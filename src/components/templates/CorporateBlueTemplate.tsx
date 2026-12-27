import { formatCurrency, formatDisplayDate } from '../../utils/currency';
import {
  BusinessLogo,
  GstSlabTable,
  SignatureAndWords,
  TaxSummaryLines,
  type TemplateProps,
} from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

export function CorporateBlueTemplate({ invoice, totals }: TemplateProps) {
  const navy = '#1E3A5F';
  const slateBg = '#F4F7FA';
  const ink = '#112238';
  const muted = '#5C6C80';
  const border = '#D7E0EA';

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
      {/* Top Corporate Bar */}
      <div style={{ height: 8, backgroundColor: navy, width: '100%' }} />

      <div style={{ padding: '36px 44px 44px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            paddingBottom: 24,
            borderBottom: `1px solid ${border}`,
          }}
        >
          <div style={{ maxWidth: 380 }}>
            <BusinessLogo invoice={invoice} accent={navy} />
            <div style={{ marginTop: 12, fontSize: 11.5, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ marginTop: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: navy, fontWeight: 600 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              backgroundColor: slateBg,
              border: `1px solid ${border}`,
              padding: '14px 18px',
              minWidth: 235,
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: navy }}>
              {invoice.taxMode === 'none' ? 'INVOICE DOCUMENT' : 'GST TAX INVOICE'}
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 16,
                fontWeight: 700,
                color: ink,
              }}
            >
              {invoice.invoiceNumber}
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: muted, display: 'grid', gap: 3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Issued</span>
                <strong style={{ color: ink }}>{formatDisplayDate(invoice.issueDate)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Due</span>
                <strong style={{ color: ink }}>{formatDisplayDate(invoice.dueDate)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Status</span>
                <strong style={{ color: navy }}>{invoice.status}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Client & Supply Strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 24,
            padding: '20px 0',
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: navy }}>
              BILLING ENTITY
            </div>
            <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 3, fontSize: 11.5, color: muted, lineHeight: 1.55 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ marginTop: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: ink }}>
                  GSTIN: {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ width: 235, textAlign: 'right' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: navy }}>
              PLACE OF SUPPLY
            </div>
            <div style={{ marginTop: 4, fontSize: 13, fontWeight: 700, color: ink }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
            <div style={{ marginTop: 10, fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: navy }}>
              TAX REGIME
            </div>
            <div style={{ marginTop: 2, fontSize: 11.5, color: muted }}>
              {invoice.taxMode === 'intra-state'
                ? 'Intra-state (CGST + SGST)'
                : invoice.taxMode === 'inter-state'
                  ? 'Inter-state (IGST)'
                  : 'Non-taxable'}
            </div>
          </div>
        </div>

        {/* Structured Corporate Ledger */}
        <div style={{ marginTop: 10, flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: `1px solid ${border}` }}>
            <thead>
              <tr style={{ backgroundColor: navy, color: '#FFFFFF' }}>
                <th style={{ padding: '10px 10px', fontSize: 10.5, fontWeight: 600, textAlign: 'left' }}>
                  Description
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 52 }}>
                  Qty
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 102 }}>
                  Rate
                </th>
                <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 54 }}>
                  Disc.
                </th>
                {invoice.taxMode !== 'none' && (
                  <th style={{ padding: '10px 6px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 54 }}>
                    GST
                  </th>
                )}
                <th style={{ padding: '10px 10px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 112 }}>
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const calc = totals.items[idx];
                const stripe = idx % 2 === 1 ? slateBg : '#FFFFFF';
                return (
                  <tr
                    key={item.id}
                    className="invoice-print-row"
                    style={{ backgroundColor: stripe, borderBottom: `1px solid ${border}` }}
                  >
                    <td style={{ padding: '11px 10px', verticalAlign: 'top' }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: ink, lineHeight: 1.45, wordBreak: 'break-word' }}>
                        {item.description || 'Untitled Item'}
                      </div>
                      {item.hsnSac && (
                        <div style={{ marginTop: 2, fontSize: 9.5, color: muted, fontFamily: '"JetBrains Mono", monospace' }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '11px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 11.5, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '11px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 11.5, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '11px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 11.5, color: muted, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    {invoice.taxMode !== 'none' && (
                      <td style={{ padding: '11px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 11.5, color: muted, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                        {item.gstRate}%
                      </td>
                    )}
                    <td style={{ padding: '11px 10px', textAlign: 'right', verticalAlign: 'top', fontSize: 12, fontWeight: 700, color: ink, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
            <div style={{ width: 295, border: `1px solid ${border}`, padding: '14px 16px', backgroundColor: slateBg }}>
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
                  alignItems: 'center',
                  marginTop: 10,
                  paddingTop: 10,
                  borderTop: `2px solid ${navy}`,
                }}
              >
                <span style={{ fontSize: 12.5, fontWeight: 700, color: navy }}>Total Due</span>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: navy,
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
            headerBg={slateBg}
            headerText={navy}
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
