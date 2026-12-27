# Documents

`server/modules/documents` and `public/dashboards/documents` ("Documentos") make documents kept on the SSH machine (`SSH_DEFAULT_*`, see [configuration.md](./configuration.md)) easier to find.

## Concepts

- **Reference** (`documents.entries`): a file or folder on that machine, with a friendly name, description, tags and free key/value metadata.
- **Collection** (`documents.collections`): a virtual tree that groups references. It is unrelated to where the files are on disk.
- A folder shows its first level only; reference a subfolder (or a single file, to give it its own metadata) with **Referenciar**.

Deleting a reference or a collection never touches the files.

## Setup

1. Set `DOCUMENTS_ROOTS` to the folders the module may use. The SSH user needs read and write access to them.
2. Sync the schema (it happens on boot in production).
3. Grant the `Documents` routes to your user in the Permissões dashboard.

## Search

Text matches name, description, path, tags and metadata, ignoring accents. File names inside referenced folders are searched with `find` (6 levels, 100 results, accent-sensitive). There is no full-text search.

## Files

- Every path goes through `realpath` and must stay inside `DOCUMENTS_ROOTS` and inside its reference.
- Only PDF, raster images, audio, video and text are served inline; everything else, HTML and SVG included, is downloaded.
- Uploads are limited to 50 MB, written to a temporary file and renamed over the target. Replacing keeps the file mode but **no previous version**.
- Symlinks are hidden from folder listings.
