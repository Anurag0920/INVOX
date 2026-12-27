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
 * Gradient Flow — Sweeping sunset-to-violet abstract wave header with warm pink/coral/indigo tones.
 */
export function GradientFlowTemplate({ invoice, totals }: TemplateProps) {
  const ink = '#1E1B2E';
  const muted = '#645D79';
  const border = '#F0DFE9';
  const accent = '#DB2777';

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
      {/* Flowing Multi-Color Gradient Wave Header */}
      <div
        style={{
          position: 'relative',
          padding: '44px 48px 66px',
          background:
            'linear-gradient(115deg, #EC4899 0%, #F97316 42%, #8B5CF6 100%)',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 390 }}>
            <BusinessLogo invoice={invoice} darkBg accent="#FFFFFF" />
            <div style={{ marginTop: 12, fontSize: 11, color: 'rgba(255,255,255,0.88)', lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', marginTop: 3, fontWeight: 600 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', opacity: 0.9 }}>
              INVOICE
            </div>
            <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 22, fontWeight: 800 }}>
              {invoice.invoiceNumber}
            </div>
            <div style={{ marginTop: 6, fontSize: 11.5, opacity: 0.92 }}>
              Due {formatDisplayDate(invoice.dueDate)}
            </div>
          </div>
        </div>

        {/* Organic Wave Bottom Cut */}
        <svg
          aria-hidden="true"
          viewBox="0 0 794 56"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: -1,
            width: '100%',
            height: 52,
            display: 'block',
          }}
        >
          <path
            d="M0,26 C180,62 360,-10 560,28 C660,46 735,34 794,18 L794,56 L0,56 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 48px 44px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr 0.7fr 0.7fr',
            gap: 18,
            paddingBottom: 22,
            borderBottom: `1.5px solid ${border}`,
          }}
        >
          <div>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em', color: accent }}>BILLED TO</div>
            <div style={{ marginTop: 5, fontSize: 15, fontWeight: 700, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 3, fontSize: 11, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>GSTIN: {invoice.client.gstin}</div>
              )}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em', color: '#EA580C' }}>ISSUE DATE</div>
            <div style={{ marginTop: 6, fontSize: 12, fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>
              {formatDisplayDate(invoice.issueDate)}
            </div>
            <div style={{ marginTop: 10, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em', color: '#7C3AED' }}>STATUS</div>
            <div style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: ink }}>{invoice.status}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em', color: '#7C3AED' }}>PLACE OF SUPPLY</div>
            <div style={{ marginTop: 6, fontSize: 12, fontWeight: 600 }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ marginTop: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#FDF2F8', color: '#9D174D' }}>
                <th style={{ padding: '10px 12px', fontSize: 10.5, fontWeight: 700, textAlign: 'left', borderRadius: '8px 0 0 8px' }}>Description</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 52 }}>Qty</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 92 }}>Rate</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 56 }}>Disc.</th>
                <th style={{ padding: '10px 8px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 54 }}>GST</th>
                <th style={{ padding: '10px 12px', fontSize: 10.5, fontWeight: 700, textAlign: 'right', width: 112, borderRadius: '0 8px 8px 0' }}>Amount</th>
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
                    <td style={{ padding: '13px 12px', fontSize: 12.5 }}>
                      <div style={{ fontWeight: 600, color: ink }}>{item.description || 'Line item'}</div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{item.quantity}</td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{formatCurrency(item.unitPrice, invoice.currency)}</td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>{item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}</td>
                    <td style={{ padding: '13px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>{invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}</td>
                    <td style={{ padding: '13px 12px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700 }}>{formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary */}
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
                padding: '14px 20px',
                borderRadius: 999,
                background: 'linear-gradient(115deg, #EC4899 0%, #F97316 52%, #8B5CF6 100%)',
                color: '#FFFFFF',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 10px 24px rgba(236, 72, 153, 0.25)',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em' }}>GRAND TOTAL</span>
              <span style={{ fontSize: 18, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        <GstSlabTable
          invoice={invoice}
          totals={totals}
          headerBg="#FDF2F8"
          headerText="#9D174D"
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
