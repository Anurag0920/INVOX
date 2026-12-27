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
 * Swiss Modern — International Typographic grid on warm off-white, signal red
 * structural bar, numbered sections 01–04, and strict flush-left discipline.
 */
export function SwissModernTemplate({ invoice, totals }: TemplateProps) {
  const red = '#DC2626';
  const ink = '#111111';
  const muted = '#595959';
  const rule = '#D4D4D0';
  const paper = '#FAFAF8';

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        backgroundColor: paper,
        color: ink,
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Signal Red Structural Header Bar */}
      <div style={{ height: 10, backgroundColor: red }} />

      <div style={{ padding: '38px 48px 44px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* 01 Masthead Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            paddingBottom: 24,
            borderBottom: `2px solid ${ink}`,
            alignItems: 'end',
          }}
        >
          <div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, fontWeight: 700, color: red, letterSpacing: '0.08em' }}>
              01 / TAX INVOICE
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 42,
                fontWeight: 800,
                lineHeight: 0.96,
                letterSpacing: '-0.04em',
                color: ink,
              }}
            >
              {invoice.invoiceNumber}
            </div>
          </div>

          <div style={{ textAlign: 'left', borderLeft: `1px solid ${rule}`, paddingLeft: 24 }}>
            <BusinessLogo invoice={invoice} accent={red} />
            <div style={{ marginTop: 10, fontSize: 10.5, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ marginTop: 2, fontFamily: '"JetBrains Mono", monospace', color: ink, fontWeight: 600 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 02 Recipient & Metadata Strict 4-Column Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.35fr 0.85fr 0.85fr 0.95fr',
            gap: 0,
            borderBottom: `1px solid ${ink}`,
          }}
        >
          <div style={{ padding: '18px 18px 18px 0', borderRight: `1px solid ${rule}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: red }}>
              02 / CLIENT
            </div>
            <div style={{ marginTop: 6, fontSize: 14, fontWeight: 800, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 4, fontSize: 10.5, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: ink, marginTop: 2 }}>
                  {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: '18px 16px', borderRight: `1px solid ${rule}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: muted }}>
              ISSUED
            </div>
            <div style={{ marginTop: 6, fontFamily: '"JetBrains Mono", monospace', fontSize: 12, fontWeight: 700 }}>
              {formatDisplayDate(invoice.issueDate)}
            </div>
            <div style={{ marginTop: 12, fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: muted }}>
              STATUS
            </div>
            <div style={{ marginTop: 4, fontSize: 12, fontWeight: 800, color: red, textTransform: 'uppercase' }}>
              {invoice.status}
            </div>
          </div>

          <div style={{ padding: '18px 16px', borderRight: `1px solid ${rule}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: muted }}>
              DUE DATE
            </div>
            <div style={{ marginTop: 6, fontFamily: '"JetBrains Mono", monospace', fontSize: 12, fontWeight: 700 }}>
              {formatDisplayDate(invoice.dueDate)}
            </div>
            <div style={{ marginTop: 12, fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: muted }}>
              CURRENCY
            </div>
            <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 12, fontWeight: 700 }}>
              {invoice.currency}
            </div>
          </div>

          <div style={{ padding: '18px 0 18px 16px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: muted }}>
              SUPPLY
            </div>
            <div style={{ marginTop: 6, fontSize: 11.5, fontWeight: 700 }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
            <div style={{ marginTop: 12, fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: muted }}>
              TAX MODE
            </div>
            <div style={{ marginTop: 4, fontSize: 11, fontWeight: 700 }}>
              {invoice.taxMode === 'intra-state'
                ? 'CGST + SGST'
                : invoice.taxMode === 'inter-state'
                ? 'IGST'
                : 'Non-taxable'}
            </div>
          </div>
        </div>

        {/* 03 Line Items */}
        <div style={{ marginTop: 26 }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: red, marginBottom: 8 }}>
            03 / SCHEDULE OF CHARGES
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', borderTop: `2px solid ${ink}` }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${ink}` }}>
                <th style={{ padding: '9px 6px 9px 0', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.08em', textAlign: 'left' }}>
                  DESCRIPTION
                </th>
                <th style={{ padding: '9px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.08em', textAlign: 'right', width: 48 }}>
                  QTY
                </th>
                <th style={{ padding: '9px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.08em', textAlign: 'right', width: 90 }}>
                  RATE
                </th>
                <th style={{ padding: '9px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.08em', textAlign: 'right', width: 54 }}>
                  DISC
                </th>
                <th style={{ padding: '9px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.08em', textAlign: 'right', width: 52 }}>
                  GST
                </th>
                <th style={{ padding: '9px 0 9px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.08em', textAlign: 'right', width: 108 }}>
                  TOTAL
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const calc = totals.items[idx];
                return (
                  <tr key={item.id} className="invoice-print-row" style={{ borderBottom: `1px solid ${rule}` }}>
                    <td style={{ padding: '12px 6px 12px 0', fontSize: 12.5, verticalAlign: 'top' }}>
                      <div style={{ fontWeight: 700, color: ink }}>{item.description || 'Line item'}</div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}
                    </td>
                    <td style={{ padding: '12px 0 12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700, verticalAlign: 'top' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 04 Summary */}
        <div className="invoice-print-block" style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 300px', gap: 28, alignItems: 'end' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 9.5, fontWeight: 700, color: red, paddingBottom: 14 }}>
            04 / SETTLEMENT & TOTALS
          </div>
          <div>
            <TaxSummaryLines
              invoice={invoice}
              totals={totals}
              mutedColor={muted}
              textColor={ink}
              borderColor={rule}
            />
            <div
              style={{
                marginTop: 10,
                borderTop: `3px solid ${ink}`,
                borderBottom: `3px solid ${red}`,
                padding: '12px 0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', color: ink }}>
                TOTAL DUE
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: red }}>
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
          borderColor={rule}
          textColor={ink}
          mutedColor={muted}
        />

        <div style={{ marginTop: 'auto' }}>
          <SignatureAndWords
            invoice={invoice}
            totals={totals}
            mutedColor={muted}
            textColor={ink}
            borderColor={rule}
          />
        </div>
      </div>
    </div>
  );
}
