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
 * 3D Aurora — Luminous violet-to-cyan aurora wash, layered angled 3D prism cards,
 * dimensional total plinth, and crisp editorial sans typography.
 */
export function Aurora3DTemplate({ invoice, totals }: TemplateProps) {
  const ink = '#1A1633';
  const muted = '#5E587A';
  const border = '#E2DCF5';
  const accent = '#7C3AED';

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
      }}
    >
      {/* Layered Aurora Hero with CSS 3D Depth */}
      <div
        style={{
          position: 'relative',
          padding: '44px 48px 38px',
          background:
            'linear-gradient(125deg, #F5F2FF 0%, #E7F7FF 48%, #FCECF8 100%)',
          borderBottom: `1px solid ${border}`,
        }}
      >
        {/* Decorative floating angled 3D-inspired SVG prisms */}
        <svg
          aria-hidden="true"
          viewBox="0 0 794 210"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <defs>
            <linearGradient id="aurora-prism-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="aurora-prism-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EC4899" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <polygon points="540,0 794,0 794,185 495,120" fill="url(#aurora-prism-1)" />
          <polygon points="620,25 794,8 794,210 570,190" fill="url(#aurora-prism-2)" />
          <circle cx="715" cy="48" r="32" fill="#FFFFFF" fillOpacity="0.55" />
          <circle cx="520" cy="175" r="18" fill="#06B6D4" fillOpacity="0.16" />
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
            <BusinessLogo invoice={invoice} accent={accent} />
            <div style={{ marginTop: 12, fontSize: 11, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>
                {[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}
              </div>
              {invoice.business.gstin && (
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 10.5,
                    color: '#5B21B6',
                    fontWeight: 600,
                  }}
                >
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          {/* 3D Floating Invoice Badge Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: '18px 22px',
              minWidth: 224,
              border: '1px solid rgba(124, 58, 237, 0.22)',
              boxShadow:
                '0 18px 34px rgba(88, 28, 135, 0.14), 6px 6px 0 rgba(124, 58, 237, 0.14)',
              textAlign: 'right',
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: accent,
                textTransform: 'uppercase',
              }}
            >
              Tax Invoice
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 17,
                fontWeight: 700,
                color: ink,
              }}
            >
              {invoice.invoiceNumber}
            </div>
            <div
              style={{
                marginTop: 6,
                display: 'inline-block',
                padding: '3px 10px',
                borderRadius: 999,
                fontSize: 10.5,
                fontWeight: 600,
                backgroundColor: '#F3EEFF',
                color: '#6D28D9',
              }}
            >
              {invoice.status}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '32px 48px 44px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Layered Party + Meta Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 18 }}>
          <div
            style={{
              borderRadius: 14,
              padding: '16px 20px',
              backgroundColor: '#FAF9FF',
              border: `1px solid ${border}`,
              boxShadow: '0 6px 16px rgba(124, 58, 237, 0.06)',
            }}
          >
            <div
              style={{
                fontSize: 9.5,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: accent,
                marginBottom: 6,
              }}
            >
              BILLED TO
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, marginTop: 2 }}>
                  GSTIN: {invoice.client.gstin}
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              borderRadius: 14,
              padding: '16px 20px',
              backgroundColor: '#F2FBFF',
              border: '1px solid #C8EAF7',
              boxShadow: '0 6px 16px rgba(6, 182, 212, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Issue Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>
                {formatDisplayDate(invoice.issueDate)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Due Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>
                {formatDisplayDate(invoice.dueDate)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Place of Supply</span>
              <span style={{ fontWeight: 600 }}>{PlaceOfSupplyMeta(invoice.placeOfSupply)}</span>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div style={{ marginTop: 28 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr
                style={{
                  background: 'linear-gradient(90deg, #7C3AED 0%, #6366F1 55%, #0891B2 100%)',
                  color: '#FFFFFF',
                }}
              >
                <th style={{ padding: '10px 12px', fontSize: 10.5, fontWeight: 600, textAlign: 'left', borderTopLeftRadius: 8 }}>
                  Description
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 52 }}>
                  Qty
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 92 }}>
                  Rate
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 58 }}>
                  Disc.
                </th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 54 }}>
                  GST
                </th>
                <th style={{ padding: '10px 12px', fontSize: 10.5, fontWeight: 600, textAlign: 'right', width: 112, borderTopRightRadius: 8 }}>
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
                    style={{
                      backgroundColor: idx % 2 === 1 ? '#FBF9FF' : '#FFFFFF',
                      borderBottom: `1px solid ${border}`,
                    }}
                  >
                    <td style={{ padding: '12px 12px', fontSize: 12.5, verticalAlign: 'top' }}>
                      <div style={{ fontWeight: 600, color: ink }}>
                        {item.description || 'Line item'}
                      </div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px 8px', fontSize: 12, textAlign: 'right', fontFamily: '"JetBrains Mono", monospace' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '12px 8px', fontSize: 12, textAlign: 'right', fontFamily: '"JetBrains Mono", monospace' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '12px 8px', fontSize: 11.5, textAlign: 'right', color: muted, fontFamily: '"JetBrains Mono", monospace' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    <td style={{ padding: '12px 8px', fontSize: 11.5, textAlign: 'right', color: muted, fontFamily: '"JetBrains Mono", monospace' }}>
                      {invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}
                    </td>
                    <td style={{ padding: '12px 12px', fontSize: 12.5, fontWeight: 700, textAlign: 'right', fontFamily: '"JetBrains Mono", monospace' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Plinth */}
        <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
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
                borderRadius: 12,
                padding: '14px 18px',
                background: 'linear-gradient(125deg, #6D28D9 0%, #4F46E5 55%, #0891B2 100%)',
                color: '#FFFFFF',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow:
                  '0 14px 26px rgba(99, 102, 241, 0.28), 5px 5px 0 rgba(124, 58, 237, 0.16)',
              }}
            >
              <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em' }}>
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
          headerBg="#F3EEFF"
          headerText="#4C1D95"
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
