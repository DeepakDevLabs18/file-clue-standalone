# File Clue

**Lost a file extension? Find out what the bytes say.** Drop a mystery file into your browser to see its likely format, the exact header and a suggested filename where the evidence is clear.

[Try File Clue](https://deepakdevlabs18.github.io/file-clue/) · [Download the source](https://github.com/DeepakDevLabs18/file-clue-standalone/archive/refs/heads/main.zip)

## Try it in ten seconds

Choose **Try a sample**. The name says `photo.txt`, but the bytes start with `89 50 4E 47` and the image header includes `IHDR`. Save the same 1×1 pixel image as `photo.png`. Your original stays untouched.

For offline use, open **index.html** locally. No install, backend, tracking, AI keys or paid plan. Inspect up to 50 files at once. JSON reports contain filenames and header bytes, so review them before sharing.

## How it works

- Read up to 16 header bytes. Compare known prefixes and check RIFF subtypes. Very short files get a warning.
- For ZIP, look for the end record in the final 65,557 bytes. Read at most 2 MiB of directory metadata and 10,000 entries. Look for Office paths without extracting contents.
- Offer renamed copies for selected formats. Leave ambiguous containers alone. Copying uses the original bytes.

Supports PNG, JPEG, GIF, TIFF, WebP, PDF, WAV, AVI, FLAC, Ogg, SQLite, gzip, 7z, RAR and ZIP, with hints for Word, Excel and PowerPoint packages.

Signatures can be forged. This tool cannot establish safety, validate entire files, restore deleted data or repair corruption. Some valid variants, large ZIP indexes and ZIP64 may go unrecognized.

## Contribute

Run `node test.mjs` with Node 20+. No dependencies. When adding a detector, include a matching fixture, a truncated case and a related format that must remain ambiguous. Use synthetic data to keep personal files private.

MIT licensed.
