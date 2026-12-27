import {
  isSafeImageDataUrl,
  isSafeSvgMarkup,
  MAX_SVG_DATA_URL_LENGTH,
} from './validation';

const ALLOWED_IMAGE_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
]);

/**
 * Validates and optionally downscales uploaded images (logo / signature)
 * so base64 data URLs stay well inside browser localStorage quotas while
 * preserving crisp print quality, alpha transparency, and SVG safety.
 */
export async function readAndOptimizeImage(
  file: File,
  options: { maxWidth?: number; maxHeight?: number; maxFileBytes?: number } = {}
): Promise<string> {
  const { maxWidth = 640, maxHeight = 320, maxFileBytes = 2 * 1024 * 1024 } = options;

  if (!file.type || !ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Please choose a valid image file (PNG, JPG, WebP, or SVG).');
  }

  if (file.size > maxFileBytes) {
    throw new Error(`Image must be smaller than ${Math.round(maxFileBytes / (1024 * 1024))} MB.`);
  }

  // Validate SVG markup before storing to block scripts, event handlers, or external refs
  if (file.type === 'image/svg+xml') {
    const svgText = await file.text();
    if (!isSafeSvgMarkup(svgText)) {
      throw new Error(
        'This SVG contains unsupported or unsafe markup. Please upload a clean SVG or PNG.'
      );
    }
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });

  if (!isSafeImageDataUrl(rawDataUrl)) {
    throw new Error('The selected image could not be validated. Please try another file.');
  }

  // Pass small validated SVGs directly to keep vector crispness
  if (file.type === 'image/svg+xml') {
    if (rawDataUrl.length > MAX_SVG_DATA_URL_LENGTH) {
      throw new Error('SVG file is too large for browser storage. Please use a smaller SVG or PNG.');
    }
    return rawDataUrl;
  }

  // Raster images: downscale via canvas if larger than max dimensions
  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const { naturalWidth: w, naturalHeight: h } = img;
      if (!w || !h) {
        resolve(rawDataUrl);
        return;
      }

      const ratio = Math.min(1, maxWidth / w, maxHeight / h);
      // Skip re-encoding if already small and reasonably sized in bytes
      if (ratio >= 1 && rawDataUrl.length < 180_000) {
        resolve(rawDataUrl);
        return;
      }

      const targetW = Math.max(1, Math.round(w * ratio));
      const targetH = Math.max(1, Math.round(h * ratio));
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      // Preserve transparency for PNG/WebP; JPEG photos compress much smaller
      const outMime = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
      const optimized =
        outMime === 'image/jpeg'
          ? canvas.toDataURL('image/jpeg', 0.86)
          : canvas.toDataURL('image/png');

      resolve(optimized.length < rawDataUrl.length ? optimized : rawDataUrl);
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}
