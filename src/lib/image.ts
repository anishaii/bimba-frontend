// Cuts the middle square out of a picture and shrinks it to size x size pixels, as a JPEG.
// Profile pictures are prepared here before they are uploaded: the file stays small (well under the
// backend's 2 MB limit), every picture has the same shape, and hidden photo data such as the
// GPS position is not sent because the picture is redrawn.
export async function squareJpeg(file: File, size = 512): Promise<Blob> {
  const bitmap = await createImageBitmap(file); // also turns phone photos the right way up
  try {
    const side = Math.min(bitmap.width, bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser cannot prepare the picture");
    context.fillStyle = "#17221D"; // transparent parts of a PNG become the card colour, not black
    context.fillRect(0, 0, size, size);
    context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not prepare the picture"))), "image/jpeg", 0.9),
    );
  } finally {
    bitmap.close();
  }
}

// Shrinks a film poster to at most maxWidth pixels wide (the shape is kept) and saves it as a JPEG.
// It tries smaller sizes until the file is under maxBytes, so it always fits the backend's 2 MB limit
// and the size limit for data sent through a Next.js server action.
export async function posterJpeg(file: File, maxBytes = 900 * 1024): Promise<Blob> {
  const bitmap = await createImageBitmap(file); // also turns phone photos the right way up
  try {
    let result: Blob | null = null;
    for (const [width, quality] of [[800, 0.88], [700, 0.8], [600, 0.7], [480, 0.6]] as const) {
      const scale = Math.min(1, width / bitmap.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("This browser cannot prepare the picture");
      context.fillStyle = "#17221D"; // transparent parts of a PNG become the card colour, not black
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      result = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not prepare the picture"))), "image/jpeg", quality),
      );
      if (result.size <= maxBytes) return result;
    }
    return result!;
  } finally {
    bitmap.close();
  }
}
