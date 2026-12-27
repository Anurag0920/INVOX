import { formatCurrency, formatDisplayDate } from '../../utils/currency';
import {
  BusinessLogo,
  GstSlabTable,
  SignatureAndWords,
  TaxSummaryLines,
  type TemplateProps,
} from './shared';
import { PlaceOfSupplyMeta } from './templateUtils';

export function EditorialTemplate({ invoice, totals }: TemplateProps) {
  const ivory = '#FBF8F2';
  const ink = '#25201B';
  const muted = '#7A6F63';
  const border = '#E1D8C9';
  const accent = '#5A4A3A';

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        backgroundColor: ivory,
        color: ink,
        padding: '50px 48px',
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Editorial Header */}
      <div
        style={{
          textAlign: 'center',
          paddingBottom: 24,
          borderBottom: `1px solid ${ink}`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <BusinessLogo invoice={invoice} accent={accent} />
        </div>
        <div
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 36,
            fontWeight: 500,
            fontStyle: 'italic',
            color: ink,
            lineHeight: 1.1,
          }}
        >
          {invoice.taxMode === 'none' ? 'Statement of Invoice' : 'Tax Invoice'}
        </div>
        <div style={{ marginTop: 8, fontSize: 11.5, color: muted, letterSpacing: '0.02em' }}>
          {[
            invoice.invoiceNumber,
            `Issued ${formatDisplayDate(invoice.issueDate)}`,
            `Due ${formatDisplayDate(invoice.dueDate)}`,
          ].join('  ·  ')}
        </div>
      </div>

      {/* Two-Column Sender & Recipient */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 36,
          padding: '24px 0',
          borderBottom: `1px solid ${border}`,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: accent }}>
            FROM
          </div>
          <div style={{ marginTop: 6, fontFamily: '"Playfair Display", Georgia, serif', fontSize: 16, fontWeight: 600 }}>
            {invoice.business.name || 'Your Business'}
          </div>
          <div style={{ marginTop: 4, fontSize: 11.5, color: muted, lineHeight: 1.6 }}>
            {invoice.business.address && <div>{invoice.business.address}</div>}
            <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
            {invoice.business.gstin && (
              <div style={{ marginTop: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: ink }}>
                GSTIN: {invoice.business.gstin}
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: accent }}>
            BILLED TO
          </div>
          <div style={{ marginTop: 6, fontFamily: '"Playfair Display", Georgia, serif', fontSize: 16, fontWeight: 600 }}>
            {invoice.client.name || 'Client Name'}
          </div>
          <div style={{ marginTop: 4, fontSize: 11.5, color: muted, lineHeight: 1.6 }}>
            {invoice.client.address && <div>{invoice.client.address}</div>}
            <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
            {invoice.client.gstin && (
              <div style={{ marginTop: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: ink }}>
                GSTIN: {invoice.client.gstin}
              </div>
            )}
            <div style={{ marginTop: 3, fontSize: 11, color: accent }}>
              Supply: {PlaceOfSupplyMeta(invoice.placeOfSupply)} · {invoice.status}
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ marginTop: 26, flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${ink}` }}>
              <th style={{ padding: '10px 6px 10px 0', fontSize: 11, fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 600, textAlign: 'left', color: ink }}>
                Description
              </th>
              <th style={{ padding: '10px 6px', fontSize: 11, fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 600, textAlign: 'right', color: ink, width: 52 }}>
                Qty
              </th>
              <th style={{ padding: '10px 6px', fontSize: 11, fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 600, textAlign: 'right', color: ink, width: 102 }}>
                Rate
              </th>
              <th style={{ padding: '10px 6px', fontSize: 11, fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 600, textAlign: 'right', color: ink, width: 56 }}>
                Disc.
              </th>
              {invoice.taxMode !== 'none' && (
                <th style={{ padding: '10px 6px', fontSize: 11, fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 600, textAlign: 'right', color: ink, width: 56 }}>
                  GST
                </th>
              )}
              <th style={{ padding: '10px 0 10px 6px', fontSize: 11, fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 600, textAlign: 'right', color: ink, width: 112 }}>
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
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: ink, lineHeight: 1.5, wordBreak: 'break-word' }}>
                      {item.description || 'Untitled Item'}
                    </div>
                    {item.hsnSac && (
                      <div style={{ marginTop: 2, fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace' }}>
                        HSN/SAC {item.hsnSac}
                      </div>
                    )}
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
                  <td style={{ padding: '14px 0 14px 6px', textAlign: 'right', verticalAlign: 'top', fontSize: 12.5, fontWeight: 600, color: ink, fontFamily: '"JetBrains Mono", monospace', fontVariantNumeric: 'tabular-nums' }}>
                    {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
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
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginTop: 10,
                paddingTop: 12,
                borderTop: `1.5px solid ${ink}`,
                borderBottom: `1px solid ${ink}`,
                paddingBottom: 10,
              }}
            >
              <span
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 16,
                  fontStyle: 'italic',
                  color: ink,
                }}
              >
                Total Payable
              </span>
              <span
                style={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: ink,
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
          headerBg="#F0E9DC"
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
