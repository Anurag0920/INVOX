import { formatCurrency, formatDisplayDate } from '../../utils/currency';
import {
  BusinessLogo,
  GstSlabTable,
  SignatureAndWords,
  TaxSummaryLines,
  type TemplateProps,
} from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

/**
 * Color Pop — Crisp white canvas with playful bold coral, sunshine yellow, cobalt,
 * and mint geometric accents inspired by contemporary brand agencies.
 */
export function ColorPopTemplate({ invoice, totals }: TemplateProps) {
  const coral = '#FF5A36';
  const cobalt = '#2563EB';
  const yellow = '#FFB800';
  const mint = '#10B981';
  const ink = '#111827';
  const muted = '#525B6B';
  const border = '#E5E7EB';

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        backgroundColor: '#FFFFFF',
        color: ink,
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Bold Geometric Color Block Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 0.9fr 0.6fr', height: 14 }}>
        <div style={{ backgroundColor: coral }} />
        <div style={{ backgroundColor: cobalt }} />
        <div style={{ backgroundColor: yellow }} />
        <div style={{ backgroundColor: mint }} />
      </div>

      <div style={{ padding: '40px 48px 44px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
          <div style={{ maxWidth: 380 }}>
            <BusinessLogo invoice={invoice} accent={coral} />
            <div style={{ marginTop: 12, fontSize: 11, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600, color: cobalt, marginTop: 4 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ position: 'relative', textAlign: 'right' }}>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: -12,
                top: -8,
                width: 68,
                height: 68,
                borderRadius: '50%',
                backgroundColor: '#FFF0B8',
                zIndex: 0,
              }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.95, color: ink }}>
                Invoice
              </div>
              <div
                style={{
                  marginTop: 8,
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: cobalt,
                  color: '#FFFFFF',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {invoice.invoiceNumber}
              </div>
            </div>
          </div>
        </div>

        {/* Colorful Meta Trio */}
        <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: '1.35fr 0.85fr 0.85fr', gap: 14 }}>
          <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#FFF5F2', border: '1.5px solid #FFD2C7' }}>
            <div style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.1em', color: coral }}>BILL TO</div>
            <div style={{ marginTop: 5, fontSize: 14.5, fontWeight: 800, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 3, fontSize: 10.5, color: muted, lineHeight: 1.45 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>GSTIN: {invoice.client.gstin}</div>
              )}
            </div>
          </div>

          <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#FFFBEB', border: '1.5px solid #FDE68A' }}>
            <div style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.1em', color: '#B45309' }}>DATES</div>
            <div style={{ marginTop: 6, fontSize: 11 }}>
              <span style={{ color: muted }}>Issued </span>
              <strong style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatDisplayDate(invoice.issueDate)}</strong>
            </div>
            <div style={{ marginTop: 4, fontSize: 11 }}>
              <span style={{ color: muted }}>Due </span>
              <strong style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatDisplayDate(invoice.dueDate)}</strong>
            </div>
          </div>

          <div style={{ padding: '14px 16px', borderRadius: 12, backgroundColor: '#ECFDF5', border: '1.5px solid #A7F3D0' }}>
            <div style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.1em', color: '#047857' }}>SUPPLY &amp; STATUS</div>
            <div style={{ marginTop: 6, fontSize: 11, fontWeight: 700, color: ink }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, fontWeight: 700, color: mint }}>
              {invoice.status}
            </div>
          </div>
        </div>

        {/* Items */}
        <div style={{ marginTop: 28 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: ink, color: '#FFFFFF' }}>
                <th style={{ padding: '10px 12px', fontSize: 10.5, fontWeight: 700, textAlign: 'left', borderTopLeftRadius: 8 }}>Description</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 52 }}>Qty</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 94 }}>Rate</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 58 }}>Disc.</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 54 }}>GST</th>
                <th style={{ padding: '10px 12px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 112, borderTopRightRadius: 8 }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const calc = totals.items[idx];
                const dotColors = [coral, cobalt, yellow, mint];
                return (
                  <tr
                    key={item.id}
                    className="invoice-print-row"
                    style={{ borderBottom: `1.5px solid ${border}` }}
                  >
                    <td style={{ padding: '13px 12px', fontSize: 12.5 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: dotColors[idx % dotColors.length],
                            flexShrink: 0,
                          }}
                        />
                        <span style={{ fontWeight: 700, color: ink }}>{item.description || 'Line item'}</span>
                      </div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2, paddingLeft: 16 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{item.quantity}</td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{formatCurrency(item.unitPrice, invoice.currency)}</td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>{item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}</td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>{invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}</td>
                    <td style={{ padding: '13px 12px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 800 }}>{formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
          <div style={{ width: 296 }}>
            <TaxSummaryLines
              invoice={invoice}
              totals={totals}
              mutedColor={muted}
              textColor={ink}
              borderColor={border}
            />
            <div
              style={{
                marginTop: 12,
                padding: '14px 18px',
                borderRadius: 12,
                backgroundColor: coral,
                color: '#FFFFFF',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: `5px 5px 0 ${cobalt}`,
              }}
            >
              <span style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: '0.08em' }}>TOTAL DUE</span>
              <span style={{ fontSize: 19, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        <GstSlabTable
          invoice={invoice}
          totals={totals}
          headerBg={cobalt}
          headerText="#FFFFFF"
          borderColor="#DBEAFE"
          textColor={ink}
          mutedColor={muted}
        />

        <div style={{ marginTop: 'auto' }}>
          <SignatureAndWords
            invoice={invoice}
            totals={totals}
            mutedColor={muted}
            textColor={ink}
            borderColor={border}
          />
        </div>
      </div>
    </div>
  );
}
