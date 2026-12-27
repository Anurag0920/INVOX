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
 * Pastel Dream — Soft lavender, blush rose, and sage rounded cards on warm ivory
 * with whisper-soft shadows and serene modern hierarchy.
 */
export function PastelDreamTemplate({ invoice, totals }: TemplateProps) {
  const lavender = '#8B7AE8';
  const ink = '#2B2742';
  const muted = '#6E6985';
  const border = '#EAE4F6';

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        backgroundColor: '#FDFBFE',
        color: ink,
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        padding: '38px 44px 44px',
      }}
    >
      {/* Subtle Pastel Corner Blobs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 794 240"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 220,
          pointerEvents: 'none',
        }}
      >
        <circle cx="72" cy="36" r="110" fill="#F3EDFF" fillOpacity="0.85" />
        <circle cx="720" cy="40" r="120" fill="#FFEBF2" fillOpacity="0.85" />
        <circle cx="420" cy="18" r="80" fill="#E9FAF2" fillOpacity="0.7" />
      </svg>

      {/* Rounded Header Card */}
      <div
        style={{
          position: 'relative',
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: '26px 28px',
          border: `1px solid ${border}`,
          boxShadow: '0 10px 28px rgba(139, 122, 232, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 24,
        }}
      >
        <div style={{ maxWidth: 380 }}>
          <BusinessLogo invoice={invoice} accent="#A78BFA" />
          <div style={{ marginTop: 10, fontSize: 11, color: muted, lineHeight: 1.55 }}>
            {invoice.business.address && <div>{invoice.business.address}</div>}
            <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
            {invoice.business.gstin && (
              <div style={{ marginTop: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: '#6D5BD0' }}>
                GSTIN: {invoice.business.gstin}
              </div>
            )}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: 999,
              backgroundColor: '#F3EEFF',
              color: '#6D5BD0',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            TAX INVOICE
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 18,
              fontWeight: 700,
              color: ink,
            }}
          >
            {invoice.invoiceNumber}
          </div>
          <div style={{ marginTop: 4, fontSize: 11, color: muted }}>
            Status: <span style={{ color: '#2F8F6B', fontWeight: 700 }}>{invoice.status}</span>
          </div>
        </div>
      </div>

      {/* Three Pastel Meta Cards */}
      <div
        style={{
          position: 'relative',
          marginTop: 18,
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.85fr 0.85fr',
          gap: 14,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFF3F7',
            borderRadius: 18,
            padding: '16px 20px',
            border: '1px solid #FBE0EA',
          }}
        >
          <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.1em', color: '#C25982' }}>
            BILLED TO
          </div>
          <div style={{ marginTop: 5, fontSize: 14.5, fontWeight: 700, color: ink }}>
            {invoice.client.name || 'Client Name'}
          </div>
          <div style={{ marginTop: 3, fontSize: 10.5, color: muted, lineHeight: 1.5 }}>
            {invoice.client.address && <div>{invoice.client.address}</div>}
            <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
            {invoice.client.gstin && (
              <div style={{ fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                GSTIN: {invoice.client.gstin}
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#F4F0FF',
            borderRadius: 18,
            padding: '16px 18px',
            border: '1px solid #E5DCFF',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#7058C4' }}>
              ISSUED ON
            </div>
            <div style={{ marginTop: 2, fontFamily: '"JetBrains Mono", monospace', fontSize: 12, fontWeight: 600 }}>
              {formatDisplayDate(invoice.issueDate)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#7058C4' }}>
              DUE BY
            </div>
            <div style={{ marginTop: 2, fontFamily: '"JetBrains Mono", monospace', fontSize: 12, fontWeight: 600 }}>
              {formatDisplayDate(invoice.dueDate)}
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#EEFBF4',
            borderRadius: 18,
            padding: '16px 18px',
            border: '1px solid #D3F2E2',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#2E8061' }}>
              SUPPLY
            </div>
            <div style={{ marginTop: 2, fontSize: 11.5, fontWeight: 600 }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#2E8061' }}>
              TOTAL DUE
            </div>
            <div style={{ marginTop: 2, fontFamily: '"JetBrains Mono", monospace', fontSize: 13.5, fontWeight: 800, color: '#1F5C45' }}>
              {formatCurrency(totals.grandTotal, invoice.currency)}
            </div>
          </div>
        </div>
      </div>

      {/* Items Card */}
      <div
        style={{
          marginTop: 20,
          backgroundColor: '#FFFFFF',
          borderRadius: 18,
          border: `1px solid ${border}`,
          padding: '6px 20px 10px',
          boxShadow: '0 8px 24px rgba(139, 122, 232, 0.05)',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `1.5px solid ${border}` }}>
              <th style={{ padding: '12px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: lavender, textAlign: 'left' }}>
                DESCRIPTION
              </th>
              <th style={{ padding: '12px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: lavender, textAlign: 'right', width: 48 }}>
                QTY
              </th>
              <th style={{ padding: '12px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: lavender, textAlign: 'right', width: 90 }}>
                RATE
              </th>
              <th style={{ padding: '12px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: lavender, textAlign: 'right', width: 54 }}>
                DISC
              </th>
              <th style={{ padding: '12px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: lavender, textAlign: 'right', width: 52 }}>
                GST
              </th>
              <th style={{ padding: '12px 6px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: lavender, textAlign: 'right', width: 108 }}>
                AMOUNT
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
                  style={{ borderBottom: idx === invoice.items.length - 1 ? 'none' : '1px solid #F2EEF9' }}
                >
                  <td style={{ padding: '12px 6px', fontSize: 12.5, verticalAlign: 'top' }}>
                    <div style={{ fontWeight: 600, color: ink }}>{item.description || 'Line item'}</div>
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
                  <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700, color: ink, verticalAlign: 'top' }}>
                    {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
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
              borderRadius: 16,
              padding: '14px 18px',
              background: 'linear-gradient(125deg, #F0ECFF 0%, #FFEAF2 55%, #E7F9F0 100%)',
              border: '1px solid #DDD4FA',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#5A47A6' }}>
              GRAND TOTAL
            </span>
            <span style={{ fontSize: 19, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: ink }}>
              {formatCurrency(totals.grandTotal, invoice.currency)}
            </span>
          </div>
        </div>
      </div>

      <GstSlabTable
        invoice={invoice}
        totals={totals}
        headerBg="#F4F0FF"
        headerText="#5A47A6"
        borderColor={border}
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
  );
}
