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
 * Creative Agency — Bold poster-scale typography, crimson left architectural rail,
 * stark ink contrast strips, and spacious editorial rhythm.
 */
export function CreativeAgencyTemplate({ invoice, totals }: TemplateProps) {
  const crimson = '#E11D48';
  const obsidian = '#0F1115';
  const ink = '#14161B';
  const muted = '#5C616E';
  const border = '#E2E4EA';
  const blush = '#FFF1F4';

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
        flexDirection: 'row',
        position: 'relative',
      }}
    >
      {/* Left Crimson Architectural Rail */}
      <div
        style={{
          width: 18,
          backgroundColor: crimson,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '28px 0',
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
          }}
        />
        <div
          style={{
            width: 2,
            flex: 1,
            margin: '20px 0',
            backgroundColor: 'rgba(255, 255, 255, 0.35)',
          }}
        />
        <div
          style={{
            width: 6,
            height: 28,
            backgroundColor: obsidian,
          }}
        />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '44px 48px 44px 42px', display: 'flex', flexDirection: 'column' }}>
        {/* Poster Masthead */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 20,
            paddingBottom: 24,
            borderBottom: `2px solid ${obsidian}`,
          }}
        >
          <div style={{ maxWidth: 400 }}>
            <div
              style={{
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: '-0.05em',
                color: obsidian,
              }}
            >
              INVOICE<span style={{ color: crimson }}>.</span>
            </div>
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: crimson,
                textTransform: 'uppercase',
              }}
            >
              <span>NO. {invoice.invoiceNumber}</span>
              <span style={{ color: '#CBD0DC' }}>/</span>
              <span style={{ color: obsidian }}>{invoice.status}</span>
            </div>
          </div>

          <div style={{ textAlign: 'right', maxWidth: 250 }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <BusinessLogo invoice={invoice} accent={obsidian} />
            </div>
            <div style={{ marginTop: 10, fontSize: 10.5, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: ink, fontWeight: 600, marginTop: 3 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stark Contrast Meta Strip */}
        <div
          style={{
            marginTop: 22,
            backgroundColor: obsidian,
            color: '#FFFFFF',
            display: 'grid',
            gridTemplateColumns: '1.35fr 0.85fr 0.85fr 0.95fr',
            padding: '16px 20px',
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.16em', color: crimson }}>
              CLIENT
            </div>
            <div style={{ marginTop: 4, fontSize: 13.5, fontWeight: 700, color: '#FFFFFF' }}>
              {invoice.client.name || 'Client Name'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.16em', color: '#9BA1B0' }}>
              ISSUED
            </div>
            <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, fontWeight: 600 }}>
              {formatDisplayDate(invoice.issueDate)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.16em', color: '#9BA1B0' }}>
              DUE DATE
            </div>
            <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, fontWeight: 600 }}>
              {formatDisplayDate(invoice.dueDate)}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.16em', color: '#9BA1B0' }}>
              PLACE OF SUPPLY
            </div>
            <div style={{ marginTop: 4, fontSize: 11.5, fontWeight: 600 }}>
              {PlaceOfSupplyMeta(invoice.placeOfSupply)}
            </div>
          </div>
        </div>

        {/* Client Address Sub-Bar */}
        <div
          style={{
            padding: '12px 20px',
            backgroundColor: blush,
            borderBottom: `1px solid #F7CFD8`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            fontSize: 11,
            color: '#4B2830',
          }}
        >
          <div>
            {[invoice.client.address, invoice.client.email, invoice.client.phone].filter(Boolean).join('  ·  ') ||
              'Client billing address'}
          </div>
          {invoice.client.gstin && (
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600, color: crimson, whiteSpace: 'nowrap' }}>
              GSTIN: {invoice.client.gstin}
            </div>
          )}
        </div>

        {/* Line Items */}
        <div style={{ marginTop: 30 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${obsidian}` }}>
                <th style={{ padding: '10px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textAlign: 'left', width: 32, color: crimson }}>
                  #
                </th>
                <th style={{ padding: '10px 8px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textAlign: 'left', color: obsidian }}>
                  DELIVERABLE
                </th>
                <th style={{ padding: '10px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textAlign: 'right', width: 48, color: obsidian }}>
                  QTY
                </th>
                <th style={{ padding: '10px 8px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textAlign: 'right', width: 88, color: obsidian }}>
                  RATE
                </th>
                <th style={{ padding: '10px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textAlign: 'right', width: 52, color: obsidian }}>
                  DISC
                </th>
                <th style={{ padding: '10px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textAlign: 'right', width: 50, color: obsidian }}>
                  GST
                </th>
                <th style={{ padding: '10px 6px', fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textAlign: 'right', width: 108, color: obsidian }}>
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
                    style={{ borderBottom: `1px solid ${border}` }}
                  >
                    <td style={{ padding: '14px 6px', fontSize: 11, fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, color: crimson, verticalAlign: 'top' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td style={{ padding: '14px 8px', fontSize: 12.5, verticalAlign: 'top' }}>
                      <div style={{ fontWeight: 700, color: ink }}>{item.description || 'Line item'}</div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '14px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '14px 8px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12, verticalAlign: 'top' }}>
                      {formatCurrency(item.unitPrice, invoice.currency)}
                    </td>
                    <td style={{ padding: '14px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                    </td>
                    <td style={{ padding: '14px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted, verticalAlign: 'top' }}>
                      {invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}
                    </td>
                    <td style={{ padding: '14px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700, color: obsidian, verticalAlign: 'top' }}>
                      {formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Block */}
        <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 28 }}>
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
                marginTop: 12,
                padding: '15px 18px',
                backgroundColor: obsidian,
                color: '#FFFFFF',
                borderLeft: `5px solid ${crimson}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '0.14em', color: '#FFFFFF' }}>
                TOTAL DUE
              </span>
              <span style={{ fontSize: 21, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: '#FFFFFF' }}>
                {formatCurrency(totals.grandTotal, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        <GstSlabTable
          invoice={invoice}
          totals={totals}
          headerBg={obsidian}
          headerText="#FFFFFF"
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
