import { getLogger, logError } from "@server/instrumentation/instrumentLogger";
import { authz } from "@server/shared/authz";

import Elysia, { status } from "elysia";

import {
  browseQuery,
  collectionBody,
  contentQuery,
  entryBody,
  MAX_DOCUMENT_BYTES,
  searchQuery,
  uploadQuery,
} from "./model";
import {
  createCollection,
  createEntry,
  getEntry,
  listCollections,
  listEntries,
  removeCollection,
  removeEntry,
  updateCollection,
  updateEntry,
} from "./service/catalog";
import { browse, listEntry, serveDocument, writeDocument } from "./service/files";
import { DocumentsError } from "./service/paths";
import { search } from "./service/search";

const log = getLogger("documents");

/**
 * A known failure keeps its status and message; anything else (SSH or database down)
 * is logged and answered without its internals.
 */
async function answer<T>(work: () => Promise<T>) {
  try {
    return await work();
  } catch (error) {
    if (error instanceof DocumentsError) return status(error.status, { error: error.message });
    logError(log, "Falha no módulo de documentos.", error);
    return status(503, { error: "Falha ao acessar os documentos" });
  }
}

const detail = (summary: string, description: string) => ({ summary, description });

export const documentsRoutes = new Elysia({
  prefix: "/api/documents",
  detail: { tags: ["Documents"] },
})
  .use(authz)
  .get("/collections", () => answer(() => listCollections()), {
    detail: detail("List Collections", "Every virtual collection; the tree is built from parentId."),
  })
  .post("/collections", ({ body }) => answer(() => createCollection(body)), {
    body: collectionBody,
    detail: detail("Create Collection", "Adds a virtual collection."),
  })
  .put("/collections/:id", ({ params, body }) => answer(() => updateCollection(params.id, body)), {
    body: collectionBody,
    detail: detail("Update Collection", "Renames or moves a collection."),
  })
  .delete("/collections/:id", ({ params }) => answer(() => removeCollection(params.id)), {
    detail: detail("Delete Collection", "Deletes a collection and its sub-collections; no file is touched."),
  })
  .get("/entries", () => answer(() => listEntries()), {
    detail: detail("List References", "Every referenced file and folder."),
  })
  .post("/entries", ({ body }) => answer(() => createEntry(body)), {
    body: entryBody,
    detail: detail("Create Reference", "References a file or folder of the SSH machine."),
  })
  .put("/entries/:id", ({ params, body }) => answer(() => updateEntry(params.id, body)), {
    body: entryBody,
    detail: detail("Update Reference", "Replaces a reference's fields."),
  })
  .delete("/entries/:id", ({ params }) => answer(() => removeEntry(params.id)), {
    detail: detail("Delete Reference", "Removes the reference; the file stays on disk."),
  })
  .get("/browse", ({ query }) => answer(() => browse(query.path)), {
    query: browseQuery,
    detail: detail("Browse Server", "Lists the allowed roots, or a folder inside them."),
  })
  .get("/entries/:id/files", ({ params }) => answer(async () => listEntry(await getEntry(params.id))), {
    detail: detail("List Folder", "First level of a referenced folder."),
  })
  .get(
    "/entries/:id/content",
    ({ params, query, request }) =>
      answer(async () =>
        serveDocument(await getEntry(params.id), {
          relative: query.path,
          download: Boolean(query.download),
          range: request.headers.get("range"),
        }),
      ),
    {
      query: contentQuery,
      detail: detail("Read File", "Streams a referenced file (or one inside a referenced folder)."),
    },
  )
  .put(
    "/entries/:id/content",
    ({ params, query, request }) =>
      answer(async () => {
        // refuse before buffering; writeDocument checks the real size again
        if (Number(request.headers.get("content-length")) > MAX_DOCUMENT_BYTES) {
          throw new DocumentsError(413, "Arquivo maior que 50 MB");
        }
        const entry = await getEntry(params.id);
        return writeDocument(entry, Buffer.from(await request.arrayBuffer()), {
          name: query.name,
          overwrite: query.overwrite === "true",
        });
      }),
    {
      parse: "none",
      query: uploadQuery,
      detail: detail("Upload File", "Raw body: a new file in a referenced folder, or a replacement (overwrite=true)."),
    },
  )
  .get("/search", ({ query }) => answer(() => search(query)), {
    query: searchQuery,
    detail: detail("Search Documents", "References by text, tag and metadata, plus file names inside folders."),
  });
