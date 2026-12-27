import React from 'react';
import type { Invoice, InvoiceTotals } from '../../types/invoice';
import { amountInWords, formatCurrency, formatDisplayDate } from '../../utils/currency';

export interface TemplateProps {
  invoice: Invoice;
  totals: InvoiceTotals;
}

export function BusinessLogo({
  invoice,
  darkBg = false,
  accent = '#6577F7',
}: {
  invoice: Invoice;
  darkBg?: boolean;
  accent?: string;
}) {
  if (invoice.business.logoDataUrl) {
    return (
      <img
        src={invoice.business.logoDataUrl}
        alt={invoice.business.name || 'Company logo'}
        decoding="async"
        referrerPolicy="no-referrer"
        style={{
          maxHeight: 46,
          maxWidth: 168,
          objectFit: 'contain',
          display: 'block',
        }}
      />
    );
  }

  const initials = (invoice.business.name || 'IN')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 8,
          backgroundColor: accent,
          color: darkBg ? '#121316' : '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '0.02em',
          flexShrink: 0,
        }}
      >
        {initials || 'IN'}
      </div>
      <span
        style={{
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: darkBg ? '#F7F5F0' : '#17191D',
          lineHeight: 1.2,
        }}
      >
        {invoice.business.name || 'Your Business Name'}
      </span>
    </div>
  );
}

export function TaxSummaryLines({
  invoice,
  totals,
  mutedColor,
  textColor,
  borderColor,
}: {
  invoice: Invoice;
  totals: InvoiceTotals;
  mutedColor: string;
  textColor: string;
  borderColor: string;
}) {
  const rowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '5px 0',
    fontSize: 12,
    lineHeight: 1.4,
  };

  const monoStyle: React.CSSProperties = {
    fontFamily: '"JetBrains Mono", monospace',
    fontVariantNumeric: 'tabular-nums',
    color: textColor,
    fontWeight: 500,
  };

  return (
    <div style={{ width: '100%' }}>
      <div style={rowStyle}>
        <span style={{ color: mutedColor }}>Gross Subtotal</span>
        <span style={monoStyle}>{formatCurrency(totals.grossSubtotal, invoice.currency)}</span>
      </div>
      {totals.totalDiscount > 0 && (
        <div style={rowStyle}>
          <span style={{ color: mutedColor }}>Discount</span>
          <span style={{ ...monoStyle, color: '#B45309' }}>
            -{formatCurrency(totals.totalDiscount, invoice.currency)}
          </span>
        </div>
      )}
      <div
        style={{
          ...rowStyle,
          borderTop: `1px solid ${borderColor}`,
          marginTop: 3,
          paddingTop: 7,
        }}
      >
        <span style={{ color: textColor, fontWeight: 600 }}>Taxable Value</span>
        <span style={{ ...monoStyle, fontWeight: 600 }}>
          {formatCurrency(totals.taxableSubtotal, invoice.currency)}
        </span>
      </div>

      {invoice.taxMode === 'intra-state' && (
        <>
          <div style={rowStyle}>
            <span style={{ color: mutedColor }}>CGST (Intra-state)</span>
            <span style={monoStyle}>{formatCurrency(totals.totalCgst, invoice.currency)}</span>
          </div>
          <div style={rowStyle}>
            <span style={{ color: mutedColor }}>SGST (Intra-state)</span>
            <span style={monoStyle}>{formatCurrency(totals.totalSgst, invoice.currency)}</span>
          </div>
        </>
      )}

      {invoice.taxMode === 'inter-state' && (
        <div style={rowStyle}>
          <span style={{ color: mutedColor }}>IGST (Inter-state)</span>
          <span style={monoStyle}>{formatCurrency(totals.totalIgst, invoice.currency)}</span>
        </div>
      )}

      {invoice.taxMode === 'none' && (
        <div style={rowStyle}>
          <span style={{ color: mutedColor }}>Tax (Non-taxable)</span>
          <span style={monoStyle}>{formatCurrency(0, invoice.currency)}</span>
        </div>
      )}

      {totals.shippingCharges > 0 && (
        <div style={rowStyle}>
          <span style={{ color: mutedColor }}>Shipping / Additional</span>
          <span style={monoStyle}>
            {formatCurrency(totals.shippingCharges, invoice.currency)}
          </span>
        </div>
      )}
    </div>
  );
}

export function GstSlabTable({
  invoice,
  totals,
  headerBg,
  headerText,
  borderColor,
  textColor,
  mutedColor,
}: {
  invoice: Invoice;
  totals: InvoiceTotals;
  headerBg: string;
  headerText: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
}) {
  if (invoice.taxMode === 'none' || totals.taxSlabs.length === 0) {
    return null;
  }

  const isIntra = invoice.taxMode === 'intra-state';

  const cellStyle: React.CSSProperties = {
    padding: '6px 8px',
    fontSize: 10.5,
    fontFamily: '"JetBrains Mono", monospace',
    fontVariantNumeric: 'tabular-nums',
    borderBottom: `1px solid ${borderColor}`,
    color: textColor,
  };

  return (
    <div className="invoice-print-block" style={{ marginTop: 22 }}>
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.08em',
          color: mutedColor,
          marginBottom: 6,
        }}
      >
        GST BREAKDOWN ({isIntra ? 'INTRA-STATE: CGST + SGST' : 'INTER-STATE: IGST'})
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', border: `1px solid ${borderColor}` }}>
        <thead>
          <tr style={{ backgroundColor: headerBg, color: headerText }}>
            <th style={{ padding: '6px 8px', fontSize: 10, fontWeight: 600, textAlign: 'left' }}>
              GST Rate
            </th>
            <th style={{ padding: '6px 8px', fontSize: 10, fontWeight: 600, textAlign: 'right' }}>
              Taxable Value
            </th>
            {isIntra ? (
              <>
                <th style={{ padding: '6px 8px', fontSize: 10, fontWeight: 600, textAlign: 'right' }}>
                  CGST
                </th>
                <th style={{ padding: '6px 8px', fontSize: 10, fontWeight: 600, textAlign: 'right' }}>
                  SGST
                </th>
              </>
            ) : (
              <th style={{ padding: '6px 8px', fontSize: 10, fontWeight: 600, textAlign: 'right' }}>
                IGST
              </th>
            )}
            <th style={{ padding: '6px 8px', fontSize: 10, fontWeight: 600, textAlign: 'right' }}>
              Total Tax
            </th>
          </tr>
        </thead>
        <tbody>
          {totals.taxSlabs.map((slab) => (
            <tr key={slab.rate} className="invoice-print-row">
              <td style={cellStyle}>{slab.rate}%</td>
              <td style={{ ...cellStyle, textAlign: 'right' }}>
                {formatCurrency(slab.taxableAmount, invoice.currency)}
              </td>
              {isIntra ? (
                <>
                  <td style={{ ...cellStyle, textAlign: 'right' }}>
                    {formatCurrency(slab.cgstAmount, invoice.currency)}
                  </td>
                  <td style={{ ...cellStyle, textAlign: 'right' }}>
                    {formatCurrency(slab.sgstAmount, invoice.currency)}
                  </td>
                </>
              ) : (
                <td style={{ ...cellStyle, textAlign: 'right' }}>
                  {formatCurrency(slab.igstAmount, invoice.currency)}
                </td>
              )}
              <td style={{ ...cellStyle, textAlign: 'right', fontWeight: 600 }}>
                {formatCurrency(slab.totalTax, invoice.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SignatureAndWords({
  invoice,
  totals,
  mutedColor,
  textColor,
  borderColor,
}: {
  invoice: Invoice;
  totals: InvoiceTotals;
  mutedColor: string;
  textColor: string;
  borderColor: string;
}) {
  return (
    <div
      className="invoice-print-block"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 28,
        marginTop: 26,
        paddingTop: 18,
        borderTop: `1px solid ${borderColor}`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.07em',
            color: mutedColor,
            marginBottom: 4,
          }}
        >
          AMOUNT IN WORDS
        </div>
        <div style={{ fontSize: 11.5, fontWeight: 600, color: textColor, lineHeight: 1.45 }}>
          {amountInWords(totals.grandTotal, invoice.currency)}
        </div>

        {invoice.notes && (
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.07em', color: mutedColor, marginBottom: 2 }}>
              NOTES
            </div>
            <div style={{ fontSize: 11, color: mutedColor, lineHeight: 1.5, whiteSpace: 'pre-line' }}>
              {invoice.notes}
            </div>
          </div>
        )}

        {invoice.terms && (
          <div style={{ marginTop: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.07em', color: mutedColor, marginBottom: 2 }}>
              TERMS & CONDITIONS
            </div>
            <div style={{ fontSize: 10.5, color: mutedColor, lineHeight: 1.45, whiteSpace: 'pre-line' }}>
              {invoice.terms}
            </div>
          </div>
        )}

        {invoice.business.bankDetails && (
          <div style={{ marginTop: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.07em', color: mutedColor, marginBottom: 2 }}>
              BANK DETAILS
            </div>
            <div
              style={{
                fontSize: 10.5,
                color: textColor,
                fontFamily: '"JetBrains Mono", monospace',
                lineHeight: 1.45,
              }}
            >
              {invoice.business.bankDetails}
            </div>
          </div>
        )}
      </div>

      <div style={{ width: 175, textAlign: 'center', flexShrink: 0 }}>
        <div
          style={{
            height: 54,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            marginBottom: 6,
          }}
        >
          {invoice.business.signatureDataUrl ? (
            <img
              src={invoice.business.signatureDataUrl}
              alt="Authorized signature"
              decoding="async"
              referrerPolicy="no-referrer"
              style={{ maxHeight: 50, maxWidth: 160, objectFit: 'contain' }}
            />
          ) : (
            <div style={{ fontSize: 11, color: mutedColor, fontStyle: 'italic' }}>
              Authorized Signatory
            </div>
          )}
        </div>
        <div style={{ borderTop: `1px solid ${borderColor}`, paddingTop: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: textColor }}>
            {invoice.business.name || 'Authorized Signatory'}
          </div>
          <div style={{ fontSize: 9.5, color: mutedColor }}>
            Issued {formatDisplayDate(invoice.issueDate)}
          </div>
        </div>
      </div>
    </div>
  );
}
