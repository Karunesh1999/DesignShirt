export interface ArtworkValidationResult {
  ok: boolean;
  error?: string;
  warning?: string;
  dataUrl?: string;
  width?: number;
  height?: number;
}

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];
const MAX_FILE_BYTES = 12 * 1024 * 1024; // 12 MB
const LOW_RES_THRESHOLD = 400;

export function readAndValidateArtwork(file: File): Promise<ArtworkValidationResult> {
  return new Promise((resolve) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      resolve({
        ok: false,
        error: 'Unsupported format. Please upload PNG, JPG, SVG, or WebP artwork.',
      });
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      resolve({
        ok: false,
        error: 'File is too large. Maximum supported artwork size is 12 MB.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => resolve({ ok: false, error: 'Failed to read the selected file.' });
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const warning =
          file.type !== 'image/svg+xml' && Math.max(w, h) < LOW_RES_THRESHOLD
            ? `Low-resolution image (${w}×${h}px). Higher resolution (1000px+) prints sharper.`
            : undefined;
        resolve({ ok: true, dataUrl, width: w, height: h, warning });
      };
      img.onerror = () => {
        resolve({ ok: true, dataUrl });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
