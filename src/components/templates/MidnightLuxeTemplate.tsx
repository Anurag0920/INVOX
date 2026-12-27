import { amountInWords, formatCurrency, formatDisplayDate } from '../../utils/currency';
import { type TemplateProps } from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

/**
 * Midnight Luxe — Deep midnight navy dark canvas framed with metallic gold
 * hairlines, Playfair Display masthead, and high-contrast ivory typography.
 */
export function MidnightLuxeTemplate({ invoice, totals }: TemplateProps) {
  const navy = '#0B132B';
  const panel = '#111C3B';
  const gold = '#D4AF37';
  const silver = '#2B3A63';
  const ivory = '#F8F5EE';
  const muted = '#A8B3CE';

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
        backgroundColor: navy,
        color: ivory,
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        padding: 26,
      }}
    >
      {/* Inner Gold-Hairline Atelier Frame */}
      <div
        style={{
          flex: 1,
          border: `1px solid ${gold}`,
          padding: '38px 42px',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Corner Accent Marks */}
        <div style={{ position: 'absolute', top: 6, left: 6, right: 6, bottom: 6, border: `1px solid rgba(212, 175, 55, 0.25)`, pointerEvents: 'none' }} />

        {/* Masthead */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 24,
            paddingBottom: 26,
            borderBottom: `1px solid ${silver}`,
          }}
        >
          <div style={{ maxWidth: 380 }}>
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
                    border: `1.5px solid ${gold}`,
                    backgroundColor: panel,
                    color: gold,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  {initials}
                </div>
                <span
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: 21,
                    fontWeight: 600,
                    color: ivory,
                    letterSpacing: '0.01em',
                  }}
                >
                  {invoice.business.name || 'Your Atelier'}
                </span>
              </div>
            )}
            <div style={{ marginTop: 12, fontSize: 11, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: gold }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 28,
                fontWeight: 600,
                color: gold,
                letterSpacing: '0.02em',
                lineHeight: 1.1,
              }}
            >
              Tax Invoice
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 14,
                fontWeight: 600,
                color: ivory,
              }}
            >
              {invoice.invoiceNumber}
            </div>
            <div style={{ marginTop: 6, fontSize: 10.5, letterSpacing: '0.14em', color: muted, textTransform: 'uppercase' }}>
              {invoice.status}
            </div>
          </div>
        </div>

        {/* Party & Meta */}
        <div
          style={{
            position: 'relative',
            marginTop: 26,
            display: 'grid',
            gridTemplateColumns: '1.25fr 1fr',
            gap: 24,
            backgroundColor: panel,
            padding: '18px 22px',
            border: `1px solid ${silver}`,
          }}
        >
          <div>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.18em', color: gold }}>
              PREPARED FOR
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 17,
                fontWeight: 600,
                color: ivory,
              }}
            >
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#DCE3F3', marginTop: 2 }}>
                  GSTIN: {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8, borderLeft: `1px solid ${silver}`, paddingLeft: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Issue Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: ivory }}>{formatDisplayDate(invoice.issueDate)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Due Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: ivory }}>{formatDisplayDate(invoice.dueDate)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Place of Supply</span>
              <span style={{ color: ivory, fontWeight: 600 }}>{PlaceOfSupplyMeta(invoice.placeOfSupply)}</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ position: 'relative', marginTop: 28 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderTop: `1px solid ${gold}`, borderBottom: `1px solid ${gold}` }}>
                <th style={{ padding: '11px 8px', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold, textAlign: 'left' }}>
                  PARTICULARS
                </th>
                <th style={{ padding: '11px 6px', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold, textAlign: 'right', width: 48 }}>
                  QTY
                </th>
                <th style={{ padding: '11px 8px', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold, textAlign: 'right', width: 92 }}>
                  RATE
                </th>
                <th style={{ padding: '11px 6px', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold, textAlign: 'right', width: 54 }}>
                  DISC
                </th>
                <th style={{ padding: '11px 6px', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold, textAlign: 'right', width: 52 }}>
                  GST
                </th>
                <th style={{ padding: '11px 8px', fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold, textAlign: 'right', width: 110 }}>
                  AMOUNT
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const calc = totals.items[idx];
                return (
                  <tr key={item.id} className="invoice-print-row" style={{ borderBottom: `1px solid ${silver}` }}>
                    <td style={{ padding: '13px 8px', fontSize: 12.5, verticalAlign: 'top' }}>
                      <div style={{ fontWeight: 600, color: ivory }}>{item.description || 'Line item'}</div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '13px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '13px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    <td style={{ padding: '13px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}
                    </td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700, color: ivory, verticalAlign: 'top' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="invoice-print-block" style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end', marginTop: 26 }}>
          <div style={{ width: 300 }}>
            <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
              <span style={{ color: muted }}>Gross Subtotal</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{formatCurrency(totals.grossSubtotal, invoice.currency)}</span>
            </div>
            {totals.totalDiscount > 0 && (
              <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
                <span style={{ color: muted }}>Discount</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: gold }}>
                  -{formatCurrency(totals.totalDiscount, invoice.currency)}
                </span>
              </div>
            )}
            <div style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderTop: `1px solid ${silver}` }}>
              <span style={{ color: ivory, fontWeight: 600 }}>Taxable Value</span>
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
                backgroundColor: panel,
                border: `1.5px solid ${gold}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.16em', color: gold }}>
                BALANCE DUE
              </span>
              <span style={{ fontSize: 19, fontWeight: 700, fontFamily: '"JetBrains Mono", monospace', color: ivory }}>
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Dark GST Slab Breakdown */}
        {invoice.taxMode !== 'none' && totals.taxSlabs.length > 0 && (
          <div className="invoice-print-block" style={{ position: 'relative', marginTop: 22 }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold, marginBottom: 6 }}>
              GST SUMMARY ({invoice.taxMode === 'intra-state' ? 'CGST + SGST' : 'IGST'})
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: `1px solid ${silver}` }}>
              <thead>
                <tr style={{ backgroundColor: panel, color: gold }}>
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
                  <tr key={slab.rate} className="invoice-print-row" style={{ borderTop: `1px solid ${silver}`, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5 }}>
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
                    <td style={{ padding: '6px 10px', textAlign: 'right', color: gold, fontWeight: 700 }}>{formatCurrency(slab.totalTax, invoice.currency)}</td>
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
            position: 'relative',
            marginTop: 'auto',
            paddingTop: 22,
            borderTop: `1px solid ${silver}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 26,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.16em', color: gold }}>
              AMOUNT IN WORDS
            </div>
            <div style={{ marginTop: 4, fontSize: 11.5, fontWeight: 600, color: ivory }}>
              {amountInWords(totals.grandTotal, invoice.currency)}
            </div>
            {invoice.notes && (
              <div style={{ marginTop: 10, fontSize: 11, color: muted, lineHeight: 1.5 }}>{invoice.notes}</div>
            )}
            {invoice.terms && (
              <div style={{ marginTop: 8, fontSize: 10.5, color: muted, lineHeight: 1.45 }}>{invoice.terms}</div>
            )}
            {invoice.business.bankDetails && (
              <div style={{ marginTop: 10, fontSize: 10.5, fontFamily: '"JetBrains Mono", monospace', color: '#DCE3F3' }}>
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
            <div style={{ borderTop: `1px solid ${gold}`, paddingTop: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: ivory }}>{invoice.business.name || 'Authorized'}</div>
              <div style={{ fontSize: 9.5, color: muted }}>Issued {formatDisplayDate(invoice.issueDate)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
