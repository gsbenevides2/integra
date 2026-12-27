import React, { useEffect, useState } from "react";

import { previewType } from "@server/modules/documents/model";

const TEXT_LIMIT = 1024 * 1024;

function TextPreview({ url }: { url: string }) {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    let current = true;
    setText(null);
    fetch(url, { headers: { range: `bytes=0-${TEXT_LIMIT - 1}` } })
      .then(async (response) => {
        // 416: an empty file has no byte 0
        if (response.status === 416) return "";
        if (!response.ok) return "Falha ao carregar o arquivo";
        return response.text();
      })
      .catch(() => "Falha ao carregar o arquivo")
      .then((body) => current && setText(body));
    return () => {
      current = false;
    };
  }, [url]);

  return (
    <pre className="
      max-h-[80dvh] overflow-auto rounded-md bg-gray-950 p-3 text-xs
      whitespace-pre-wrap
    ">
      {text ?? "Carregando..."}
    </pre>
  );
}

/** Native browser viewers only; anything else is download-only. */
export function FilePreview({ name, url }: { name: string; url: string }) {
  const kind = previewType(name)?.kind;
  // open parameters of the browser's PDF viewer: page width, no thumbnail panel
  if (kind === "pdf") return <iframe src={`${url}#view=FitH&navpanes=0`} title={name} className="
    h-[80dvh] w-full shrink-0 rounded-md bg-white
  " />;
  if (kind === "image") return <img src={url} alt={name} className="
    max-h-[80dvh] w-full rounded-md object-contain
  " />;
  if (kind === "video") return <video src={url} controls className="
    max-h-[80dvh] w-full rounded-md
  " />;
  if (kind === "audio") return <audio src={url} controls className="w-full" />;
  if (kind === "text") return <TextPreview url={url} />;
  return <p className="text-sm text-mist-400">Sem pré-visualização para este tipo de arquivo.</p>;
}
