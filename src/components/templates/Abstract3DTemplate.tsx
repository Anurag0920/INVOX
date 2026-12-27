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
 * 3D Abstract — Isometric SVG geometric cubes, stacked offset dimensional cards,
 * hard+soft offset shadows, and cool electric sky-blue accents.
 */
export function Abstract3DTemplate({ invoice, totals }: TemplateProps) {
  const sky = '#0EA5E9';
  const cobalt = '#0369A1';
  const ink = '#0C1E33';
  const muted = '#52657A';
  const border = '#D7E7F5';

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        backgroundColor: '#F8FBFF',
        color: ink,
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Isometric 3D Abstract Hero */}
      <div
        style={{
          position: 'relative',
          padding: '44px 48px 36px',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #EAF5FF 65%, #E0F2FE 100%)',
          borderBottom: `1.5px solid ${border}`,
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 794 220"
          preserveAspectRatio="xMaxYMid slice"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          {/* Isometric Cube 1 */}
          <g transform="translate(560, 26)">
            <polygon points="48,0 96,26 48,52 0,26" fill="#38BDF8" fillOpacity="0.28" />
            <polygon points="0,26 48,52 48,108 0,82" fill="#0284C7" fillOpacity="0.22" />
            <polygon points="96,26 48,52 48,108 96,82" fill="#0EA5E9" fillOpacity="0.14" />
          </g>
          {/* Isometric Cube 2 */}
          <g transform="translate(652, 74)">
            <polygon points="36,0 72,20 36,40 0,20" fill="#6366F1" fillOpacity="0.24" />
            <polygon points="0,20 36,40 36,84 0,64" fill="#4F46E5" fillOpacity="0.18" />
            <polygon points="72,20 36,40 36,84 72,64" fill="#818CF8" fillOpacity="0.14" />
          </g>
          {/* Isometric Slab */}
          <g transform="translate(476, 136)">
            <polygon points="44,0 88,22 44,44 0,22" fill="#0EA5E9" fillOpacity="0.18" />
            <polygon points="0,22 44,44 44,58 0,36" fill="#0369A1" fillOpacity="0.18" />
            <polygon points="88,22 44,44 44,58 88,36" fill="#38BDF8" fillOpacity="0.14" />
          </g>
        </svg>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 380 }}>
            <BusinessLogo invoice={invoice} accent={sky} />
            <div style={{ marginTop: 12, fontSize: 11, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: cobalt, fontWeight: 600 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          {/* Offset Dimensional Invoice Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: '18px 22px',
              minWidth: 224,
              border: `1.5px solid ${ink}`,
              boxShadow: `6px 6px 0 ${sky}, 12px 12px 24px rgba(14, 165, 233, 0.16)`,
              textAlign: 'right',
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.16em', color: cobalt }}>
              TAX INVOICE
            </div>
            <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 17, fontWeight: 800, color: ink }}>
              {invoice.invoiceNumber}
            </div>
            <div style={{ marginTop: 5, fontSize: 10.5, color: muted, fontWeight: 600 }}>
              Status: <span style={{ color: cobalt, fontWeight: 700 }}>{invoice.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '30px 48px 44px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Offset 3D Party & Date Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 22 }}>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 10,
              padding: '16px 20px',
              border: `1.5px solid ${border}`,
              boxShadow: '5px 5px 0 #E0F2FE',
            }}
          >
            <div style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', color: cobalt }}>
              BILLED TO
            </div>
            <div style={{ marginTop: 6, fontSize: 15, fontWeight: 700, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: ink, marginTop: 2 }}>
                  GSTIN: {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 10,
              padding: '16px 20px',
              border: `1.5px solid ${border}`,
              boxShadow: '5px 5px 0 #E0E7FF',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Issue Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>
                {formatDisplayDate(invoice.issueDate)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Due Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>
                {formatDisplayDate(invoice.dueDate)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Supply</span>
              <span style={{ fontWeight: 700 }}>{PlaceOfSupplyMeta(invoice.placeOfSupply)}</span>
            </div>
          </div>
        </div>

        {/* Offset Table Frame */}
        <div
          style={{
            marginTop: 28,
            backgroundColor: '#FFFFFF',
            borderRadius: 10,
            border: `1.5px solid ${ink}`,
            boxShadow: '6px 6px 0 #DBEAFE',
            overflow: 'hidden',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: ink, color: '#FFFFFF' }}>
                <th style={{ padding: '11px 12px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textAlign: 'left' }}>
                  DESCRIPTION
                </th>
                <th style={{ padding: '11px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textAlign: 'right', width: 50 }}>
                  QTY
                </th>
                <th style={{ padding: '11px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textAlign: 'right', width: 92 }}>
                  RATE
                </th>
                <th style={{ padding: '11px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textAlign: 'right', width: 56 }}>
                  DISC
                </th>
                <th style={{ padding: '11px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textAlign: 'right', width: 54 }}>
                  GST
                </th>
                <th style={{ padding: '11px 12px', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textAlign: 'right', width: 110 }}>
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
                      backgroundColor: idx % 2 === 1 ? '#F4F9FF' : '#FFFFFF',
                      borderTop: `1px solid ${border}`,
                    }}
                  >
                    <td style={{ padding: '12px 12px', fontSize: 12.5, verticalAlign: 'top' }}>
                      <div style={{ fontWeight: 600, color: ink }}>{item.description || 'Line item'}</div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}
                    </td>
                    <td style={{ padding: '12px 12px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700, verticalAlign: 'top' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Plinth */}
        <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 26 }}>
          <div style={{ width: 298 }}>
            <TaxSummaryLines
              invoice={invoice}
              totals={totals}
              mutedColor={muted}
              textColor={ink}
              borderColor={border}
            />
            <div
              style={{
                marginTop: 14,
                borderRadius: 10,
                padding: '14px 18px',
                backgroundColor: sky,
                color: '#FFFFFF',
                border: `1.5px solid ${ink}`,
                boxShadow: `5px 5px 0 ${ink}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em' }}>
                GRAND TOTAL
              </span>
              <span style={{ fontSize: 19, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        <GstSlabTable
          invoice={invoice}
          totals={totals}
          headerBg="#E0F2FE"
          headerText={ink}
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
    </div>
  );
}
