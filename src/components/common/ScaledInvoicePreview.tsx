import React, { useEffect, useRef, useState } from 'react';
import type { Invoice } from '../../types/invoice';
import { InvoiceDocument } from '../templates/InvoiceDocument';

interface ScaledInvoicePreviewProps {
  invoice: Invoice;
  className?: string;
  maxScale?: number;
  exportRef?: React.Ref<HTMLDivElement>;
}

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

export const ScaledInvoicePreview = React.memo(function ScaledInvoicePreview({
  invoice,
  className = '',
  maxScale = 1,
  exportRef,
}: ScaledInvoicePreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(() => Math.min(maxScale, 0.45));
  const [docHeight, setDocHeight] = useState(A4_HEIGHT);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container) return;

    let rafId = 0;

    const measure = () => {
      const width = container.clientWidth;
      if (width > 0) {
        const nextScale = Math.min(maxScale, width / A4_WIDTH);
        setScale((prev) => (Math.abs(prev - nextScale) > 0.002 ? nextScale : prev));
      }
      if (inner) {
        const measured = inner.scrollHeight || inner.offsetHeight;
        if (measured > 100) {
          setDocHeight((prev) => (Math.abs(prev - measured) > 2 ? measured : prev));
        }
      }
    };

    const scheduleMeasure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(container);
    if (inner) ro.observe(inner);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [maxScale]);

  const scaledWidth = Math.round(A4_WIDTH * scale);
  const scaledHeight = Math.round(docHeight * scale);

  return (
    <div ref={containerRef} className={`print-scale-outer w-full overflow-hidden ${className}`}>
      <div
        className="print-scale-frame mx-auto relative overflow-hidden"
        style={{
          width: scaledWidth,
          height: scaledHeight,
        }}
      >
        <div
          ref={innerRef}
          className="print-scale-inner"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: A4_WIDTH,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <InvoiceDocument invoice={invoice} innerRef={exportRef} />
        </div>
      </div>
    </div>
  );
});
