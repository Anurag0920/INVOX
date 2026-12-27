import { formatCurrency, formatDisplayDate } from '../../utils/currency';
import {
  BusinessLogo,
  GstSlabTable,
  SignatureAndWords,
  TaxSummaryLines,
  type TemplateProps,
} from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

export function RoyalBlackTemplate({ invoice, totals }: TemplateProps) {
  const obsidian = '#121316';
  const gold = '#C5A059';
  const ink = '#1A1B1F';
  const muted = '#6C6F75';
  const border = '#E6DFD1';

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
      }}
    >
      {/* Luxury Obsidian Masthead */}
      <div
        style={{
          backgroundColor: obsidian,
          color: '#F7F5F0',
          padding: '44px 46px 36px',
          borderBottom: `3px solid ${gold}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ maxWidth: 380 }}>
          <BusinessLogo invoice={invoice} darkBg accent={gold} />
          <div style={{ marginTop: 14, fontSize: 11.5, color: '#B7B3A9', lineHeight: 1.55 }}>
            {invoice.business.address && <div>{invoice.business.address}</div>}
            <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
            {invoice.business.gstin && (
              <div
                style={{
                  marginTop: 4,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 10.5,
                  color: gold,
                }}
              >
                GSTIN: {invoice.business.gstin}
              </div>
            )}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: '0.01em',
              color: gold,
              lineHeight: 1.1,
            }}
          >
            {invoice.taxMode === 'none' ? 'Invoice' : 'Tax Invoice'}
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 13,
              color: '#F7F5F0',
              letterSpacing: '0.04em',
            }}
          >
            {invoice.invoiceNumber}
          </div>
          <div style={{ marginTop: 6, fontSize: 11, color: '#B7B3A9' }}>
            {invoice.status} · Issued {formatDisplayDate(invoice.issueDate)}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '32px 46px 46px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 28,
            paddingBottom: 22,
            borderBottom: `1px solid ${border}`,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: gold }}>
              PREPARED FOR
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 19,
                fontWeight: 600,
                color: ink,
              }}
            >
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 4, fontSize: 11.5, color: muted, lineHeight: 1.55 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: ink }}>
                  GSTIN: {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ width: 250, textAlign: 'right' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Issue Date</span>
              <span style={{ fontWeight: 600 }}>{formatDisplayDate(invoice.issueDate)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Due Date</span>
              <span style={{ fontWeight: 600 }}>{formatDisplayDate(invoice.dueDate)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Place of Supply</span>
              <span style={{ fontWeight: 600 }}>{PlaceOfSupplyMeta(invoice.placeOfSupply)}</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ marginTop: 26, flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#FAF7F0', borderTop: `1px solid ${gold}`, borderBottom: `1px solid ${gold}` }}>
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textAlign: 'left', color: obsidian }}>
                  ITEM DESCRIPTION
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textAlign: 'right', color: obsidian, width: 52 }}>
                  QTY
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textAlign: 'right', color: obsidian, width: 102 }}>
                  RATE
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textAlign: 'right', color: obsidian, width: 56 }}>
                  DISC.
                </th>
                {invoice.taxMode !== 'none' && (
                  <th style={{ padding: '10px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textAlign: 'right', color: obsidian, width: 56 }}>
                    GST
                  </th>
                )}
                <th style={{ padding: '10px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textAlign: 'right', color: obsidian, width: 112 }}>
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
                    style={{ borderBottom: `1px solid ${border}` }}
                  >
                    <td style={{ padding: '13px 8px', verticalAlign: 'top' }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: ink, lineHeight: 1.45, wordBreak: 'break-word' }}>
                        {item.description || 'Untitled Item'}
                      </div>
                      {item.hsnSac && (
                        <div style={{ marginTop: 2, fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace' }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '13px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '13px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '13px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, color: muted, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    {invoice.taxMode !== 'none' && (
                      <td style={{ padding: '13px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, color: muted, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                        {item.gstRate}%
                      </td>
                    )}
                    <td style={{ padding: '13px 8px', textAlign: 'right', verticalAlign: 'top', fontSize: 12.5, fontWeight: 600, color: ink, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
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
                  backgroundColor: obsidian,
                  color: '#F7F5F0',
                  padding: '13px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: `2px solid ${gold}`,
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.09em', color: gold }}>
                  AMOUNT DUE
                </span>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    fontFamily: '"JetBrains Mono", monospace',
                    fontVariantNumeric: 'tabular-nums',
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
            headerBg={obsidian}
            headerText={gold}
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
