import { formatCurrency, formatDisplayDate } from '../../utils/currency';
import {
  BusinessLogo,
  GstSlabTable,
  SignatureAndWords,
  TaxSummaryLines,
  type TemplateProps,
} from './shared';
import { PlaceOfSupplyMeta, getStatusColors } from './templateUtils';

export function MinimalProTemplate({ invoice, totals }: TemplateProps) {
  const statusColor = getStatusColors(invoice.status);
  const border = '#E8EAED';
  const ink = '#17191D';
  const muted = '#777E87';

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        backgroundColor: '#FFFFFF',
        color: ink,
        padding: '48px 46px',
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Masthead */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          paddingBottom: 28,
          borderBottom: `1px solid ${border}`,
        }}
      >
        <div style={{ maxWidth: 380 }}>
          <BusinessLogo invoice={invoice} accent="#17191D" />
          <div style={{ marginTop: 12, fontSize: 11.5, color: muted, lineHeight: 1.55 }}>
            {invoice.business.address && <div>{invoice.business.address}</div>}
            <div style={{ marginTop: 2 }}>
              {[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}
            </div>
            {invoice.business.gstin && (
              <div
                style={{
                  marginTop: 4,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 10.5,
                  color: ink,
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
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: ink,
              lineHeight: 1.1,
            }}
          >
            {invoice.taxMode === 'none' ? 'Invoice' : 'Tax Invoice'}
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 13,
              fontWeight: 600,
              color: ink,
            }}
          >
            {invoice.invoiceNumber}
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 11,
              fontWeight: 600,
              color: statusColor.text,
            }}
          >
            Status: {invoice.status}
          </div>
        </div>
      </div>

      {/* Meta & Client Grid */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 32,
          padding: '24px 0',
          borderBottom: `1px solid ${border}`,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: muted }}>
            BILLED TO
          </div>
          <div style={{ marginTop: 6, fontSize: 15, fontWeight: 700, color: ink }}>
            {invoice.client.name || 'Client Name'}
          </div>
          <div style={{ marginTop: 4, fontSize: 11.5, color: muted, lineHeight: 1.55 }}>
            {invoice.client.address && <div>{invoice.client.address}</div>}
            <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
            {invoice.client.gstin && (
              <div
                style={{
                  marginTop: 4,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 10.5,
                  color: ink,
                }}
              >
                GSTIN: {invoice.client.gstin}
              </div>
            )}
          </div>
        </div>

        <div style={{ width: 250, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 16px' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', color: muted }}>
              ISSUE DATE
            </div>
            <div style={{ marginTop: 3, fontSize: 12, fontWeight: 600, color: ink }}>
              {formatDisplayDate(invoice.issueDate)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', color: muted }}>
              DUE DATE
            </div>
            <div style={{ marginTop: 3, fontSize: 12, fontWeight: 600, color: ink }}>
              {formatDisplayDate(invoice.dueDate)}
            </div>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', color: muted }}>
              PLACE OF SUPPLY
            </div>
            <div style={{ marginTop: 3, fontSize: 12, fontWeight: 600, color: ink }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
          </div>
        </div>
      </div>

      {/* Line Items Table */}
      <div style={{ marginTop: 26, flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${ink}` }}>
              <th style={{ padding: '10px 6px 10px 0', fontSize: 10.5, fontWeight: 700, textAlign: 'left', color: ink }}>
                Description
              </th>
              <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: ink, width: 52 }}>
                Qty
              </th>
              <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: ink, width: 102 }}>
                Rate
              </th>
              <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: ink, width: 56 }}>
                Disc.
              </th>
              {invoice.taxMode !== 'none' && (
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: ink, width: 56 }}>
                  GST
                </th>
              )}
              <th style={{ padding: '10px 0 10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: ink, width: 112 }}>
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
                  <td style={{ padding: '13px 10px 13px 0', verticalAlign: 'top' }}>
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
                  <td style={{ padding: '13px 0 13px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12.5, fontWeight: 600, color: ink, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                    {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Summary */}
        <div
          className="invoice-print-block"
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: 22,
          }}
        >
          <div style={{ width: 290 }}>
            <TaxSummaryLines
              invoice={invoice}
              totals={totals}
              mutedColor={muted}
              textColor={ink}
              borderColor={border}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginTop: 10,
                paddingTop: 12,
                borderTop: `2px solid ${ink}`,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: ink }}>Grand Total</span>
              <span
                style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: ink,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: '-0.02em',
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
          headerBg="#F7F8FA"
          headerText={ink}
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
  );
}
