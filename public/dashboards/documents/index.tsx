import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import {
  DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext/context";
import { IconButton } from "@public/components/IconButton";
import { Input } from "@public/components/Input";
import { Select } from "@public/components/Select";
import { useToast } from "@public/components/Toast";

import {
  Bars3Icon,
  ChevronDownIcon,
  ChevronRightIcon,
  DocumentIcon,
  DocumentMagnifyingGlassIcon,
  FolderIcon,
  PencilIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

import { type Collection, type Entry, errorMessage, type FileHit, getDocumentsEdenClient } from "./client";
import { CollectionFormModal } from "./component/CollectionFormModal";
import { EntryDrawerContent } from "./component/EntryDrawerContent";
import { type EntryDraft, EntryFormModal } from "./component/EntryFormModal";
import { flattenTree, subtreeIds } from "./tree";

/** Sidebar selection: every reference, or those without a collection; else an id. */
const ALL = "all";
const NONE = "";
const SEARCH_DELAY_MS = 300;

interface Results {
  entries: Entry[];
  files: FileHit[];
  filesError: string | null;
}

const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));

function DocumentsDashboard() {
  const globalDrawer = useGlobalDrawer();
  const { showToast } = useToast();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [selected, setSelected] = useState(ALL);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [meta, setMeta] = useState("");
  const [results, setResults] = useState<Results | null>(null);
  const [opened, setOpened] = useState<{ id: string; file?: string } | null>(null);
  const [draft, setDraft] = useState<EntryDraft | null>(null);
  const [dragged, setDragged] = useState<Collection | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [collectionForm, setCollectionForm] = useState<{ open: boolean; collection?: Collection }>({ open: false });

  const reload = useCallback(async () => {
    const api = getDocumentsEdenClient().api.documents;
    const [tree, list] = await Promise.all([api.collections.get(), api.entries.get()]);
    if (tree.error || list.error) return showToast("Falha ao buscar documentos", "error");
    setCollections(tree.data as unknown as Collection[]);
    setEntries(list.data as unknown as Entry[]);
  }, [showToast]);

  useEffect(() => {
    reload();
  }, [reload]);

  const isSearching = Boolean(q.trim() || tag || meta);

  useEffect(() => {
    setResults(null);
    if (!isSearching) return;
    let current = true;
    const timer = setTimeout(async () => {
      const query = { ...(q.trim() ? { q: q.trim() } : {}), ...(tag ? { tag } : {}), ...(meta ? { meta } : {}) };
      const { data, error } = await getDocumentsEdenClient().api.documents.search.get({ query });
      if (!current) return;
      if (error) return showToast(errorMessage(error, "Falha na busca"), "error");
      setResults(data as unknown as Results);
    }, SEARCH_DELAY_MS);
    return () => {
      current = false;
      clearTimeout(timer);
    };
    // `entries` re-runs the search after a reference changes
  }, [q, tag, meta, isSearching, entries, showToast]);

  const inSelection = (entry: Entry) => {
    if (selected === ALL) return true;
    if (selected === NONE) return !entry.collectionId;
    return subtreeIds(collections, selected).has(entry.collectionId ?? "");
  };
  const visible = isSearching ? (results?.entries ?? []) : entries.filter(inSelection);
  const selectedCollection = collections.find((c) => c.id === selected);
  const metadataKeys = unique(entries.flatMap((e) => Object.keys(e.metadata)));
  const filterOptions = (all: string, values: string[]) => [
    { value: "", label: all },
    ...unique(values).map((value) => ({ value, label: value })),
  ];

  // not onto itself, its own sub-collections or the parent it already has
  const canDrop = (parentId: string | null) =>
    dragged !== null &&
    dragged.parentId !== parentId &&
    !(parentId && subtreeIds(collections, dragged.id).has(parentId));

  const move = async (collection: Collection, parentId: string | null) => {
    const { error } = await getDocumentsEdenClient()
      .api.documents.collections({ id: collection.id })
      .put({ name: collection.name, parentId });
    if (error) return showToast(errorMessage(error, "Falha ao mover coleção"), "error");
    showToast("Coleção movida", "success");
    reload();
  };

  /** Drag handlers of a sidebar row; `parentId` is undefined where nothing can be dropped. */
  const dragProps = (collection?: Collection, parentId = collection?.id) => ({
    draggable: Boolean(collection),
    onDragStart: (event: React.DragEvent) => {
      // Firefox only starts a drag that carries data
      event.dataTransfer?.setData("text/plain", collection!.name);
      setDragged(collection!);
    },
    onDragEnd: () => setDragged(null),
    onDragOver: (event: React.DragEvent) => {
      if (parentId !== undefined && canDrop(parentId || null)) event.preventDefault();
    },
    onDrop: (event: React.DragEvent) => {
      event.preventDefault();
      if (parentId !== undefined && canDrop(parentId || null)) move(dragged!, parentId || null);
      setDragged(null);
    },
  });

  const sidebarButton = (id: string, label: string, drag = dragProps()) => (
    <button
      key={id}
      type="button"
      aria-current={selected === id}
      className={`
        min-w-0 flex-1 cursor-pointer truncate rounded-md px-2 py-1.5 text-left
        text-sm
        ${selected === id ? "bg-blue-900 text-white" : "hover:bg-gray-800"}
      `}
      onClick={() => setSelected(id)}
      {...drag}
    >
      {label}
    </button>
  );

  const toggle = (id: string) =>
    setExpanded((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  /** A sidebar line: the indentation and, on a collection with children, its toggle. */
  const sidebarRow = (id: string, button: React.ReactNode, depth = 0, name = "") => {
    const hasChildren = collections.some((c) => c.parentId === id);
    const isExpanded = expanded.has(id);
    const Chevron = isExpanded ? ChevronDownIcon : ChevronRightIcon;
    return (
      <div key={id} className="flex items-center" style={{ paddingLeft: `${depth}rem` }}>
        {hasChildren ? (
          <IconButton onClick={() => toggle(id)} aria-expanded={isExpanded} aria-label={`${isExpanded ? "Recolher" : "Expandir"} ${name}`}>
            <Chevron className="size-4" />
          </IconButton>
        ) : (
          <span className="size-6 shrink-0" />
        )}
        {button}
      </div>
    );
  };

  // branches start closed: only what is under an expanded collection shows
  const rows = flattenTree(collections.filter((c) => !c.parentId || expanded.has(c.parentId)));

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <IconButton onClick={() => globalDrawer.setIsOpen(true)} aria-label="Abrir menu">
            <Bars3Icon className="size-5" />
          </IconButton>
          <h1 className="text-xl">Documentos</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setCollectionForm({ open: true })}>Nova coleção</Button>
          <Button onClick={() => setDraft({ collectionId: selectedCollection?.id ?? null })}>
            <PlusIcon className="size-4.5" />
            <span>Nova referência</span>
          </Button>
        </div>
      </div>

      <div className="
        grid grid-cols-1 items-end gap-2
        md:grid-cols-[1fr_12rem_16rem]
      ">
        <Input aria-label="Buscar" type="search" placeholder="Buscar por nome, tag, metadado ou arquivo" value={q} onChange={(e) => setQ(e.target.value)} />
        <Select aria-label="Filtrar por tag" options={filterOptions("Todas as tags", entries.flatMap((e) => e.tags))} value={tag} onChange={setTag} />
        <Select
          aria-label="Filtrar por metadado"
          options={filterOptions("Todos os metadados", entries.flatMap((e) => Object.entries(e.metadata).map(([k, v]) => `${k}:${v}`)))}
          value={meta}
          onChange={setMeta}
        />
      </div>

      <div className="
        grid grid-cols-1 gap-4
        md:grid-cols-[14rem_1fr]
      ">
        <nav
          aria-label="Coleções"
          className="
            flex flex-col gap-1 self-start
            md:sticky md:top-4 md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto
          "
        >
          <button
            type="button"
            aria-expanded={isPanelOpen}
            className="
              flex cursor-pointer items-center justify-between rounded-md px-2
              py-1.5 text-sm font-semibold
              hover:bg-gray-800
            "
            onClick={() => setIsPanelOpen(!isPanelOpen)}
          >
            Coleções
            {isPanelOpen ? <ChevronDownIcon className="size-4" /> : <ChevronRightIcon className="
              size-4
            " />}
          </button>
          {isPanelOpen && (
            <>
              {sidebarRow(ALL, sidebarButton(ALL, "Todas", dragProps(undefined, "")))}
              {sidebarRow(NONE, sidebarButton(NONE, "Sem coleção"))}
              {rows.map(({ collection, depth }) =>
                sidebarRow(
                  collection.id,
                  sidebarButton(collection.id, collection.name, dragProps(collection)),
                  depth,
                  collection.name,
                ),
              )}
              {collections.length > 1 && (
                <p className="px-3 text-xs text-mist-400">
                  Arraste uma coleção sobre outra para movê-la, ou sobre &quot;Todas&quot; para o topo.
                </p>
              )}
              {selectedCollection && (
                <Button variant="secondary" onClick={() => setCollectionForm({ open: true, collection: selectedCollection })}>
                  <PencilIcon className="size-4" />
                  <span>Editar coleção</span>
                </Button>
              )}
            </>
          )}
        </nav>

        <div className="flex min-w-0 flex-col gap-4">
          {isSearching && !results && <p className="text-sm text-mist-400">Buscando...</p>}
          <ul className="
            grid grid-cols-1 gap-2
            xl:grid-cols-3
          ">
            {visible.map((entry) => {
              const Icon = entry.kind === "folder" ? FolderIcon : DocumentIcon;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    className="
                      flex size-full cursor-pointer flex-col gap-1 rounded-lg
                      border border-mist-700 p-3 text-left
                      hover:bg-gray-800
                    "
                    onClick={() => setOpened({ id: entry.id })}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <Icon className="size-5 shrink-0" />
                      <span className="truncate">{entry.name}</span>
                    </span>
                    <span className="truncate text-xs text-mist-400">{entry.path}</span>
                    {entry.tags.length > 0 && <span className="text-xs">{entry.tags.join(" · ")}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          {!isSearching && visible.length === 0 && <p className="
            text-sm text-mist-400
          ">Nenhuma referência aqui.</p>}
          {results && results.entries.length === 0 && results.files.length === 0 && (
            <p className="text-sm text-mist-400">Nada encontrado.</p>
          )}
          {results?.filesError && (
            <p className="text-sm text-red-400">Não foi possível buscar nos arquivos: {results.filesError}</p>
          )}
          {results && results.files.length > 0 && (
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">Arquivos dentro das pastas</h2>
              {results.files.map((hit) => (
                <button
                  key={`${hit.entryId}/${hit.path}`}
                  type="button"
                  className="
                    flex cursor-pointer flex-col rounded-md px-2 py-1 text-left
                    text-sm
                    hover:bg-gray-800
                  "
                  onClick={() => setOpened({ id: hit.entryId, file: hit.path })}
                >
                  <span className="truncate">{hit.name}</span>
                  <span className="truncate text-xs text-mist-400">{hit.entryName} / {hit.path}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <EntryDrawerContent
        entry={entries.find((e) => e.id === opened?.id) ?? null}
        initialFile={opened?.file}
        onClose={() => setOpened(null)}
        onChanged={reload}
        onEdit={setDraft}
      />
      <EntryFormModal
        draft={draft}
        collections={collections}
        metadataKeys={metadataKeys}
        onClose={() => setDraft(null)}
        onSaved={reload}
      />
      <CollectionFormModal
        isOpen={collectionForm.open}
        collection={collectionForm.collection}
        parentId={selectedCollection?.id ?? null}
        collections={collections}
        onClose={() => setCollectionForm({ open: false })}
        onSaved={() => {
          if (collectionForm.collection) setSelected(ALL);
          reload();
        }}
      />
    </div>
  );
}

export const documentsDashboard: DashboardData = {
  id: "documents",
  name: "Documentos",
  icon: DocumentMagnifyingGlassIcon,
  content: DocumentsDashboard,
};
