import { formatCurrency, formatDisplayDate } from '../../utils/currency';
import {
  BusinessLogo,
  GstSlabTable,
  SignatureAndWords,
  TaxSummaryLines,
  type TemplateProps,
} from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

export function ModernGradientTemplate({ invoice, totals }: TemplateProps) {
  const accent = '#6577F7';
  const ink = '#181B2E';
  const muted = '#676E85';
  const border = '#E6E9F4';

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
      {/* Indigo-Violet Gradient Header */}
      <div
        style={{
          background: 'linear-gradient(125deg, #4F5EF2 0%, #6577F7 52%, #8A6DF6 100%)',
          color: '#FFFFFF',
          padding: '42px 46px 36px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ maxWidth: 380 }}>
          <BusinessLogo invoice={invoice} darkBg accent="rgba(255,255,255,0.22)" />
          <div style={{ marginTop: 12, fontSize: 11.5, color: 'rgba(255,255,255,0.86)', lineHeight: 1.55 }}>
            {invoice.business.address && <div>{invoice.business.address}</div>}
            <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
            {invoice.business.gstin && (
              <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: '#FFFFFF' }}>
                GSTIN: {invoice.business.gstin}
              </div>
            )}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.8)' }}>
            {invoice.taxMode === 'none' ? 'INVOICE' : 'TAX INVOICE'}
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 20,
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            {invoice.invoiceNumber}
          </div>
          <div style={{ marginTop: 10, fontSize: 11.5, color: 'rgba(255,255,255,0.9)' }}>
            Balance Due:{' '}
            <strong style={{ fontFamily: '"JetBrains Mono", monospace' }}>
              {formatCurrency(totals.grandTotal, invoice.currency)}
            </strong>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '28px 46px 46px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 24,
            backgroundColor: '#F5F7FF',
            borderRadius: 10,
            padding: '18px 20px',
            border: `1px solid ${border}`,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: accent }}>
              BILL TO
            </div>
            <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: ink }}>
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

          <div style={{ width: 250, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 14px' }}>
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.07em', color: muted }}>
                ISSUED
              </div>
              <div style={{ marginTop: 2, fontSize: 12, fontWeight: 600 }}>
                {formatDisplayDate(invoice.issueDate)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.07em', color: muted }}>
                DUE DATE
              </div>
              <div style={{ marginTop: 2, fontSize: 12, fontWeight: 600 }}>
                {formatDisplayDate(invoice.dueDate)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.07em', color: muted }}>
                STATUS
              </div>
              <div style={{ marginTop: 2, fontSize: 12, fontWeight: 700, color: accent }}>
                {invoice.status}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.07em', color: muted }}>
                SUPPLY
              </div>
              <div style={{ marginTop: 2, fontSize: 11.5, fontWeight: 600 }}>
                {PlaceOfSupplyMeta(invoice.placeOfSupply)}
              </div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div style={{ marginTop: 26, flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${accent}` }}>
                <th style={{ padding: '10px 6px 10px 0', fontSize: 10.5, fontWeight: 700, textAlign: 'left', color: accent }}>
                  Service / Product
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: accent, width: 52 }}>
                  Qty
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: accent, width: 102 }}>
                  Unit Price
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: accent, width: 56 }}>
                  Disc.
                </th>
                {invoice.taxMode !== 'none' && (
                  <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: accent, width: 56 }}>
                    GST
                  </th>
                )}
                <th style={{ padding: '10px 0 10px 6px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', color: accent, width: 112 }}>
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
                    <td style={{ padding: '13px 0 13px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12.5, fontWeight: 700, color: ink, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
            <div style={{ width: 295 }}>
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
                  borderRadius: 8,
                  padding: '12px 14px',
                  background: 'linear-gradient(125deg, #4F5EF2 0%, #7C6DF7 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700 }}>Grand Total</span>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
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
            headerBg="#EEF0FF"
            headerText="#3D4AD6"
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
