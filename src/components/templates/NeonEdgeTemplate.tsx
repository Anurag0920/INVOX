import { amountInWords, formatCurrency, formatDisplayDate } from '../../utils/currency';
import { type TemplateProps } from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

/**
 * Neon Edge — Obsidian dark canvas energized with electric cyan & magenta glowing accents.
 * Explicit high-contrast colors ensure both PDF export and print retain crisp legibility.
 */
export function NeonEdgeTemplate({ invoice, totals }: TemplateProps) {
  const bg = '#090B10';
  const surface = '#111520';
  const border = '#222A3D';
  const ink = '#F4F7FB';
  const muted = '#98A4BC';
  const cyan = '#00F5D4';
  const magenta = '#FF2E93';

  const initials =
    (invoice.business.name || 'IN')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'IN';

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        backgroundColor: bg,
        color: ink,
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Top Neon Accent Strip */}
      <div
        style={{
          height: 5,
          background: `linear-gradient(90deg, ${cyan} 0%, #3B82F6 50%, ${magenta} 100%)`,
          boxShadow: '0 0 18px rgba(0, 245, 212, 0.45)',
        }}
      />

      <div style={{ padding: '42px 48px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Masthead */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 24,
            paddingBottom: 28,
            borderBottom: `1px solid ${border}`,
          }}
        >
          <div style={{ maxWidth: 390 }}>
            {invoice.business.logoDataUrl ? (
              <img
                src={invoice.business.logoDataUrl}
                alt={invoice.business.name || 'Company logo'}
                decoding="async"
                referrerPolicy="no-referrer"
                style={{ maxHeight: 46, maxWidth: 168, objectFit: 'contain', display: 'block' }}
              />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: `linear-gradient(135deg, ${cyan} 0%, #0EA5E9 100%)`,
                    color: '#061015',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 800,
                    boxShadow: '0 0 16px rgba(0, 245, 212, 0.4)',
                  }}
                >
                  {initials}
                </div>
                <span style={{ fontSize: 19, fontWeight: 800, color: ink, letterSpacing: '-0.02em' }}>
                  {invoice.business.name || 'Your Studio'}
                </span>
              </div>
            )}
            <div style={{ marginTop: 12, fontSize: 11, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ color: cyan, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, marginTop: 4 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: magenta,
                textTransform: 'uppercase',
              }}
            >
              TAX INVOICE
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 22,
                fontWeight: 700,
                color: ink,
                letterSpacing: '-0.02em',
              }}
            >
              {invoice.invoiceNumber}
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: muted }}>
              Status:{' '}
              <span style={{ color: cyan, fontWeight: 700 }}>{invoice.status.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Glowing Info Panels */}
        <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 18 }}>
          <div
            style={{
              backgroundColor: surface,
              borderRadius: 12,
              padding: '16px 20px',
              border: `1px solid ${border}`,
              borderLeft: `3px solid ${cyan}`,
            }}
          >
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.14em', color: cyan }}>
              BILLED TO
            </div>
            <div style={{ marginTop: 6, fontSize: 15, fontWeight: 700, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#D0DAEC', marginTop: 2 }}>
                  GSTIN: {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              backgroundColor: surface,
              borderRadius: 12,
              padding: '16px 20px',
              border: `1px solid ${border}`,
              borderLeft: `3px solid ${magenta}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Issued</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: ink, fontWeight: 600 }}>
                {formatDisplayDate(invoice.issueDate)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Due</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: ink, fontWeight: 600 }}>
                {formatDisplayDate(invoice.dueDate)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Supply</span>
              <span style={{ color: ink, fontWeight: 600 }}>{PlaceOfSupplyMeta(invoice.placeOfSupply)}</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ marginTop: 28 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${cyan}` }}>
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: cyan, textAlign: 'left' }}>
                  ITEM
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: cyan, textAlign: 'right', width: 52 }}>
                  QTY
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: cyan, textAlign: 'right', width: 94 }}>
                  RATE
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: cyan, textAlign: 'right', width: 58 }}>
                  DISC
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: cyan, textAlign: 'right', width: 54 }}>
                  GST
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: cyan, textAlign: 'right', width: 114 }}>
                  TOTAL
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const calc = totals.items[idx];
                return (
                  <tr
                    key={item.id}
                    className="invoice-print-row"
                    style={{
                      backgroundColor: idx % 2 === 1 ? '#0E121B' : 'transparent',
                      borderBottom: `1px solid ${border}`,
                    }}
                  >
                    <td style={{ padding: '12px 8px', fontSize: 12.5 }}>
                      <div style={{ fontWeight: 600, color: ink }}>
                        {item.description || 'Line item'}
                      </div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>
                      {invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700, color: '#FFFFFF' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 26 }}>
          <div style={{ width: 304 }}>
            <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
              <span style={{ color: muted }}>Gross Subtotal</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatCurrency(totals.grossSubtotal, invoice.currency)}</span>
            </div>
            {totals.totalDiscount > 0 && (
              <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
                <span style={{ color: muted }}>Discount</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: magenta }}>
                  -{formatCurrency(totals.totalDiscount, invoice.currency)}
                </span>
              </div>
            )}
            <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderTop: `1px solid ${border}` }}>
              <span style={{ color: ink, fontWeight: 600 }}>Taxable Value</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>{formatCurrency(totals.taxableSubtotal, invoice.currency)}</span>
            </div>
            {invoice.taxMode === 'intra-state' && (
              <>
                <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                  <span style={{ color: muted }}>CGST</span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatCurrency(totals.totalCgst, invoice.currency)}</span>
                </div>
                <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                  <span style={{ color: muted }}>SGST</span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatCurrency(totals.totalSgst, invoice.currency)}</span>
                </div>
              </>
            )}
            {invoice.taxMode === 'inter-state' && (
              <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                <span style={{ color: muted }}>IGST</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatCurrency(totals.totalIgst, invoice.currency)}</span>
              </div>
            )}
            {totals.shippingCharges > 0 && (
              <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                <span style={{ color: muted }}>Shipping</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatCurrency(totals.shippingCharges, invoice.currency)}</span>
              </div>
            )}

            <div
              style={{
                marginTop: 12,
                padding: '14px 18px',
                borderRadius: 12,
                backgroundColor: surface,
                border: `1.5px solid ${cyan}`,
                boxShadow: '0 0 22px rgba(0, 245, 212, 0.22)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: cyan }}>
                AMOUNT DUE
              </span>
              <span style={{ fontSize: 20, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: '#FFFFFF' }}>
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* GST Slab Table (Dark High-Contrast) */}
        {invoice.taxMode !== 'none' && totals.taxSlabs.length > 0 && (
          <div className="invoice-print-block" style={{ marginTop: 24 }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em', color: magenta, marginBottom: 6 }}>
              GST BREAKDOWN ({invoice.taxMode === 'intra-state' ? 'CGST + SGST' : 'IGST'})
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: `1px solid ${border}` }}>
              <thead>
                <tr style={{ backgroundColor: surface, color: cyan }}>
                  <th style={{ padding: '7px 10px', fontSize: 10, textAlign: 'left' }}>Rate</th>
                  <th style={{ padding: '7px 10px', fontSize: 10, textAlign: 'right' }}>Taxable</th>
                  {invoice.taxMode === 'intra-state' ? (
                    <>
                      <th style={{ padding: '7px 10px', fontSize: 10, textAlign: 'right' }}>CGST</th>
                      <th style={{ padding: '7px 10px', fontSize: 10, textAlign: 'right' }}>SGST</th>
                    </>
                  ) : (
                    <th style={{ padding: '7px 10px', fontSize: 10, textAlign: 'right' }}>IGST</th>
                  )}
                  <th style={{ padding: '7px 10px', fontSize: 10, textAlign: 'right' }}>Total Tax</th>
                </tr>
              </thead>
              <tbody>
                {totals.taxSlabs.map((slab) => (
                  <tr key={slab.rate} className="invoice-print-row" style={{ borderTop: `1px solid ${border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5 }}>
                    <td style={{ padding: '6px 10px' }}>{slab.rate}%</td>
                    <td style={{ padding: '6px 10px', textAlign: 'right' }}>{formatCurrency(slab.taxableAmount, invoice.currency)}</td>
                    {invoice.taxMode === 'intra-state' ? (
                      <>
                        <td style={{ padding: '6px 10px', textAlign: 'right' }}>{formatCurrency(slab.cgstAmount, invoice.currency)}</td>
                        <td style={{ padding: '6px 10px', textAlign: 'right' }}>{formatCurrency(slab.sgstAmount, invoice.currency)}</td>
                      </>
                    ) : (
                      <td style={{ padding: '6px 10px', textAlign: 'right' }}>{formatCurrency(slab.igstAmount, invoice.currency)}</td>
                    )}
                    <td style={{ padding: '6px 10px', textAlign: 'right', color: cyan, fontWeight: 700 }}>{formatCurrency(slab.totalTax, invoice.currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        <div
          className="invoice-print-block"
          style={{
            marginTop: 'auto',
            paddingTop: 24,
            borderTop: `1px solid ${border}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 28,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em', color: cyan }}>
              AMOUNT IN WORDS
            </div>
            <div style={{ marginTop: 4, fontSize: 11.5, fontWeight: 600, color: ink }}>
              {amountInWords(totals.grandTotal, invoice.currency)}
            </div>
            {invoice.notes && (
              <div style={{ marginTop: 10, fontSize: 11, color: muted, lineHeight: 1.5 }}>{invoice.notes}</div>
            )}
            {invoice.terms && (
              <div style={{ marginTop: 8, fontSize: 10.5, color: muted, lineHeight: 1.45 }}>{invoice.terms}</div>
            )}
            {invoice.business.bankDetails && (
              <div style={{ marginTop: 10, fontSize: 10.5, fontFamily: '"JetBrains Mono", monospace', color: '#D0DAEC' }}>
                {invoice.business.bankDetails}
              </div>
            )}
          </div>

          <div style={{ width: 175, textAlign: 'center', flexShrink: 0 }}>
            <div style={{ height: 50, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginBottom: 6 }}>
              {invoice.business.signatureDataUrl ? (
                <img
                  src={invoice.business.signatureDataUrl}
                  alt="Authorized signature"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ maxHeight: 46, maxWidth: 155, objectFit: 'contain', filter: 'invert(1) brightness(1.4)' }}
                />
              ) : (
                <div style={{ fontSize: 11, color: muted, fontStyle: 'italic' }}>Authorized Signatory</div>
              )}
            </div>
            <div style={{ borderTop: `1px solid ${magenta}`, paddingTop: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: ink }}>{invoice.business.name || 'Authorized'}</div>
              <div style={{ fontSize: 9.5, color: muted }}>Issued {formatDisplayDate(invoice.issueDate)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
