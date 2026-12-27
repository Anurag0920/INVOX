import { formatCurrency, formatDisplayDate } from '../../utils/currency';
import {
  BusinessLogo,
  GstSlabTable,
  SignatureAndWords,
  TaxSummaryLines,
  type TemplateProps,
} from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

export function CreativeStudioTemplate({ invoice, totals }: TemplateProps) {
  const accent = '#4F46E5';
  const ink = '#111217';
  const muted = '#636672';
  const border = '#E2E4EC';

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
        overflow: 'hidden',
      }}
    >
      {/* Subtle geometric studio accent corner */}
      <div
        style={{
          padding: '44px 46px 26px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          borderBottom: `3px solid ${ink}`,
        }}
      >
        <div>
          <BusinessLogo invoice={invoice} accent={accent} />
          <div style={{ marginTop: 22, fontSize: 44, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.95, color: ink }}>
            Invoice.
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: muted }}>
            {invoice.taxMode === 'none' ? 'Commercial Statement' : 'GST Compliant Tax Invoice'} · {invoice.status}
          </div>
        </div>

        <div style={{ textAlign: 'right', maxWidth: 280 }}>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: ink,
              color: '#FFFFFF',
              padding: '6px 12px',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}
          >
            {invoice.invoiceNumber}
          </div>
          <div style={{ marginTop: 14, fontSize: 11.5, color: muted, lineHeight: 1.55 }}>
            {invoice.business.address && <div>{invoice.business.address}</div>}
            <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
            {invoice.business.gstin && (
              <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: accent, fontWeight: 600 }}>
                GSTIN: {invoice.business.gstin}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '26px 46px 46px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.35fr 1fr 0.9fr',
            gap: 20,
            paddingBottom: 22,
            borderBottom: `1px solid ${border}`,
          }}
        >
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.09em', color: accent }}>
              01. CLIENT
            </div>
            <div style={{ marginTop: 5, fontSize: 15, fontWeight: 800, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 3, fontSize: 11.5, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ marginTop: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: ink }}>
                  GSTIN: {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.09em', color: accent }}>
              02. SCHEDULE
            </div>
            <div style={{ marginTop: 5, fontSize: 11.5, color: muted }}>Issued</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: ink }}>{formatDisplayDate(invoice.issueDate)}</div>
            <div style={{ marginTop: 6, fontSize: 11.5, color: muted }}>Due Date</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: ink }}>{formatDisplayDate(invoice.dueDate)}</div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.09em', color: accent }}>
              03. SUPPLY
            </div>
            <div style={{ marginTop: 5, fontSize: 12.5, fontWeight: 700, color: ink }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
            <div style={{ marginTop: 8, fontSize: 10.5, color: muted }}>Total Amount</div>
            <div
              style={{
                fontSize: 19,
                fontWeight: 800,
                color: accent,
                fontFamily: '"JetBrains Mono", monospace',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {formatCurrency(totals.grandTotal, invoice.currency)}
            </div>
          </div>
        </div>

        {/* Items */}
        <div style={{ marginTop: 26, flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1.5px solid ${ink}` }}>
                <th style={{ padding: '10px 6px 10px 0', fontSize: 10.5, fontWeight: 800, textAlign: 'left', color: ink }}>
                  Deliverable
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 800, textAlign: 'right', color: ink, width: 52 }}>
                  Qty
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 800, textAlign: 'right', color: ink, width: 102 }}>
                  Rate
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 800, textAlign: 'right', color: ink, width: 54 }}>
                  Disc.
                </th>
                {invoice.taxMode !== 'none' && (
                  <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 800, textAlign: 'right', color: ink, width: 54 }}>
                    GST
                  </th>
                )}
                <th style={{ padding: '10px 0 10px 6px', fontSize: 10.5, fontWeight: 800, textAlign: 'right', color: ink, width: 112 }}>
                  Amount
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
                    style={{ borderBottom: `1px solid ${border}` }}
                  >
                    <td style={{ padding: '14px 10px 14px 0', verticalAlign: 'top' }}>
                      <div style={{ display: 'flex', gap: 10 }}>
                        <span style={{ fontSize: 10.5, fontWeight: 700, color: accent, fontFamily: '"JetBrains Mono", monospace', paddingTop: 2 }}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <div style={{ fontSize: 12.5, fontWeight: 700, color: ink, lineHeight: 1.45, wordBreak: 'break-word' }}>
                            {item.description || 'Untitled Item'}
                          </div>
                          {item.hsnSac && (
                            <div style={{ marginTop: 2, fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace' }}>
                              HSN/SAC {item.hsnSac}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '14px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '14px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, color: muted, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    {invoice.taxMode !== 'none' && (
                      <td style={{ padding: '14px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, color: muted, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                        {item.gstRate}%
                      </td>
                    )}
                    <td style={{ padding: '14px 0 14px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12.5, fontWeight: 800, color: ink, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
            <div style={{ width: 300 }}>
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
                  paddingTop: 12,
                  borderTop: `3px solid ${ink}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 800, color: ink }}>Grand Total</span>
                <span
                  style={{
                    fontSize: 21,
                    fontWeight: 800,
                    color: accent,
                    fontFamily: '"JetBrains Mono", monospace',
                    fontVariantNumeric: 'tabular-nums',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {formatCurrency(totals.grandTotal, invoice.currency)}
                </span>
              </div>
            </div>
          </div>

          <GstSlabTable
            invoice={invoice}
            totals={totals}
            headerBg={ink}
            headerText="#FFFFFF"
            borderColor={border}
            textColor={ink}
            mutedColor={muted}
          />
        </div>

        <SignatureAndWords
          invoice={invoice}
          totals={totals}
          mutedColor={muted}
          textColor={ink}
          borderColor={border}
        />
      </div>
    </div>
  );
}
