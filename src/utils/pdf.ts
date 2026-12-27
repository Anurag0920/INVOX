/**
 * Generates a real A4 multi-page PDF from a rendered invoice DOM node.
 * Heavy PDF libraries are loaded on demand when the user exports.
 * Filenames strictly follow: INVOX-[INVOICE-NUMBER].pdf
 */
export async function exportInvoiceToPdf(
  element: HTMLElement,
  invoiceNumber: string
): Promise<string> {
  const filename = `${sanitizeInvoiceFilename(invoiceNumber)}.pdf`;

  // Temporarily mount an off-screen clean clone at exact A4 width (794px @ 96dpi)
  // so scaled previews or mobile tabs never shrink or clip the exported PDF.
  const sandbox = document.createElement('div');
  sandbox.style.position = 'fixed';
  sandbox.style.left = '-10000px';
  sandbox.style.top = '0';
  sandbox.style.width = '794px';
  sandbox.style.background = '#ffffff';
  sandbox.style.zIndex = '-9999';
  sandbox.style.pointerEvents = 'none';

  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.width = '794px';
  clone.style.minHeight = '1123px';
  clone.style.transform = 'none';
  clone.style.boxShadow = 'none';
  clone.style.borderRadius = '0';
  clone.style.margin = '0';
  const innerPage = clone.querySelector<HTMLElement>('.invoice-print-page');
  if (innerPage) {
    innerPage.style.overflow = 'visible';
  }
  sandbox.appendChild(clone);
  document.body.appendChild(sandbox);

  try {
    // Allow web fonts, images (logo/signature), & layout to settle
    if (document.fonts) {
      await document.fonts.ready;
    }
    const imgs = Array.from(clone.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise<void>((resolve) => {
          const timer = window.setTimeout(resolve, 2500);
          const done = () => {
            window.clearTimeout(timer);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        });
      })
    );

    // Collect row bottoms relative to clone top to avoid slicing table rows mid-line
    const cloneRect = clone.getBoundingClientRect();
    const protectedBottoms: { top: number; bottom: number }[] = [];
    clone
      .querySelectorAll('.invoice-print-row, .invoice-print-block')
      .forEach((node) => {
        const rect = (node as HTMLElement).getBoundingClientRect();
        protectedBottoms.push({
          top: rect.top - cloneRect.top,
          bottom: rect.bottom - cloneRect.top,
        });
      });

    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ]);

    const scale = 2;
    const canvas = await html2canvas(clone, {
      scale,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
      width: 794,
      windowWidth: 794,
    });

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidthMm = 210;
    const pageHeightMm = 297;
    const pxPerMm = canvas.width / pageWidthMm;
    const pageHeightPx = Math.floor(pageHeightMm * pxPerMm);

    const totalHeightPx = canvas.height;
    let offsetY = 0;
    let pageIndex = 0;

    while (offsetY < totalHeightPx - 2) {
      let sliceEnd = Math.min(offsetY + pageHeightPx, totalHeightPx);

      // If slicing before the end, pull sliceEnd above any protected row/block that straddles it
      if (sliceEnd < totalHeightPx) {
        const cssSliceEnd = sliceEnd / scale;
        const cssOffsetY = offsetY / scale;
        for (const block of protectedBottoms) {
          if (block.top < cssSliceEnd && block.bottom > cssSliceEnd) {
            if (block.top > cssOffsetY + 80) {
              sliceEnd = Math.floor(block.top * scale);
            }
          }
        }
      }

      const sliceHeight = Math.max(1, sliceEnd - offsetY);
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeight;
      const ctx = pageCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(
          canvas,
          0,
          offsetY,
          canvas.width,
          sliceHeight,
          0,
          0,
          canvas.width,
          sliceHeight
        );
      }

      const imgData = pageCanvas.toDataURL('image/jpeg', 0.96);
      const sliceHeightMm = sliceHeight / pxPerMm;

      if (pageIndex > 0) {
        pdf.addPage('a4', 'portrait');
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, pageWidthMm, sliceHeightMm, undefined, 'FAST');

      offsetY = sliceEnd;
      pageIndex++;
    }

    pdf.save(filename);
    return filename;
  } finally {
    document.body.removeChild(sandbox);
  }
}

export function sanitizeInvoiceFilename(invoiceNumber?: string): string {
  const safeNum = String(invoiceNumber || 'DRAFT')
    .trim()
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
    .toUpperCase();
  return `INVOX-${safeNum || 'DRAFT'}`;
}

export function printCurrentInvoice(invoiceNumber?: string): void {
  const originalTitle = document.title;
  const printTitle = sanitizeInvoiceFilename(invoiceNumber);

  // Restore original tab title after the print dialog closes
  const restore = () => {
    document.title = originalTitle;
    window.removeEventListener('afterprint', restore);
  };
  window.addEventListener('afterprint', restore, { once: true });

  // Update title synchronously so Chrome/Edge "Save as PDF" suggests INVOX-[NUMBER].pdf
  document.title = printTitle;

  // Call window.print() synchronously inside the click gesture so modern browsers always open the native dialog
  window.print();

  // Safety fallback in case a browser doesn't emit afterprint reliably
  window.setTimeout(() => {
    if (document.title === printTitle) {
      document.title = originalTitle;
    }
  }, 1500);
}
