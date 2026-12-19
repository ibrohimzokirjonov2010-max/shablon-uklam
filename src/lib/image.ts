/** Shrinks a photo and returns it as a data URL: unlike a blob address, it survives a reload and can be published. */
export async function shrinkImage(file: File, limit = 800, type = "image/webp") {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; image.src = url; });
    const width = image.naturalWidth || limit;
    const height = image.naturalHeight || limit;
    const ratio = Math.min(1, limit / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL(type, 0.8);
  } finally {
    URL.revokeObjectURL(url);
  }
}
