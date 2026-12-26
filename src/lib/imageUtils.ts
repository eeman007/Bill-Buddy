const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

export interface PreparedBillImage {
  dataUrl: string;
  base64: string;
  mimeType: string;
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_TYPES.has(file.type.toLowerCase())) {
    return "Please choose a JPG, PNG, or WebP photo of your electricity bill.";
  }
  if (file.size > 12 * 1024 * 1024) {
    return "Please choose a photo smaller than 12 MB.";
  }
  return null;
}

export async function prepareBillImage(file: File): Promise<PreparedBillImage> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read this file."));
    reader.readAsDataURL(file);
  });

  // Load into Image so we can gently downscale huge smartphone photos (>1800px)
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("This file could not be opened as an image."));
    el.src = rawDataUrl;
  });

  const maxSide = 1800;
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
  const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

  // If already compact JPEG/PNG/WebP and under 2.5MB, send directly
  if (scale === 1 && file.size <= 2.5 * 1024 * 1024) {
    const normalizedMime = file.type.toLowerCase() === "image/jpg" ? "image/jpeg" : file.type.toLowerCase();
    return {
      dataUrl: rawDataUrl,
      base64: rawDataUrl.split(",")[1] ?? "",
      mimeType: normalizedMime,
    };
  }

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    const normalizedMime = file.type.toLowerCase() === "image/jpg" ? "image/jpeg" : file.type.toLowerCase();
    return {
      dataUrl: rawDataUrl,
      base64: rawDataUrl.split(",")[1] ?? "",
      mimeType: normalizedMime,
    };
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  const mimeType = "image/jpeg";
  const dataUrl = canvas.toDataURL(mimeType, 0.88);
  return {
    dataUrl,
    base64: dataUrl.split(",")[1] ?? "",
    mimeType,
  };
}
