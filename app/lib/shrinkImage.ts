// Phone camera photos of a bill are often 3-8 MB. Sending that over a weak
// mobile connection takes long and is the most likely moment for the upload to
// drop ("Load failed"). A bill stays perfectly readable at 2000 px, which is
// usually under 1 MB, so big photos are shrunk in the browser first.
// Anything that cannot be shrunk (PDFs, HEIC on browsers that cannot open it,
// old browsers) is sent unchanged: this never blocks the upload.

const SHRINK_ABOVE_BYTES = 1.5 * 1024 * 1024;
const MAX_SIDE_PX = 2000;
const JPEG_QUALITY = 0.85;

export async function shrinkImage(file: File): Promise<File> {
  try {
    if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
    if (file.size <= SHRINK_ABOVE_BYTES) return file;
    if (typeof createImageBitmap !== "function") return file;

    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE_PX / Math.max(bitmap.width, bitmap.height));
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close?.();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY)
    );
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.[a-z0-9]+$/i, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    return file;
  }
}
