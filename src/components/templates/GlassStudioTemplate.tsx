import React from 'react';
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
 * Glass Studio — Translucent frosted glassmorphism panels with specular borders
 * floating over soft SVG atmospheric color spheres (100% html2canvas & print safe).
 */
export function GlassStudioTemplate({ invoice, totals }: TemplateProps) {
  const ink = '#0F172A';
  const muted = '#475569';
  const accent = '#0284C7';
  const border = 'rgba(148, 163, 184, 0.35)';

  const glassCard: React.CSSProperties = {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    border: '1px solid rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    boxShadow:
      '0 12px 30px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1)',
  };

  return (
    <div
      className="invoice-print-page"
      style={{
        width: 794,
        minHeight: 1123,
        background: 'linear-gradient(155deg, #EAF4FF 0%, #F4F0FF 52%, #E8FBF8 100%)',
        color: ink,
        boxSizing: 'border-box',
        fontFamily: '"Manrope", -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Atmospheric Radial Spheres */}
      <svg
        aria-hidden="true"
        viewBox="0 0 794 1123"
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
          <radialGradient id="glass-orb-blue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glass-orb-violet" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glass-orb-teal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="670" cy="140" r="240" fill="url(#glass-orb-blue)" />
        <circle cx="110" cy="360" r="220" fill="url(#glass-orb-violet)" />
        <circle cx="640" cy="910" r="250" fill="url(#glass-orb-teal)" />
      </svg>

      <div style={{ position: 'relative', zIndex: 1, padding: '38px 42px 42px', flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Header Glass Panel */}
        <div style={{ ...glassCard, padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
          <div style={{ maxWidth: 380 }}>
            <BusinessLogo invoice={invoice} accent={accent} />
            <div style={{ marginTop: 10, fontSize: 11, color: muted, lineHeight: 1.55 }}>
              {invoice.business.address && <div>{invoice.business.address}</div>}
              <div>{[invoice.business.email, invoice.business.phone].filter(Boolean).join(' · ')}</div>
              {invoice.business.gstin && (
                <div style={{ marginTop: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: '#0369A1', fontWeight: 600 }}>
                  GSTIN: {invoice.business.gstin}
                </div>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', color: accent }}>TAX INVOICE</div>
            <div style={{ marginTop: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 20, fontWeight: 700, color: ink }}>
              {invoice.invoiceNumber}
            </div>
            <div
              style={{
                marginTop: 6,
                display: 'inline-block',
                padding: '3px 10px',
                borderRadius: 999,
                backgroundColor: 'rgba(2, 132, 199, 0.12)',
                color: '#0369A1',
                fontSize: 10.5,
                fontWeight: 700,
              }}
            >
              {invoice.status}
            </div>
          </div>
        </div>

        {/* Party & Metadata Glass Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 16 }}>
          <div style={{ ...glassCard, padding: '18px 22px' }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em', color: accent }}>BILLED TO</div>
            <div style={{ marginTop: 5, fontSize: 15, fontWeight: 700, color: ink }}>
              {invoice.client.name || 'Client Name'}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, color: muted, lineHeight: 1.5 }}>
              {invoice.client.address && <div>{invoice.client.address}</div>}
              <div>{[invoice.client.email, invoice.client.phone].filter(Boolean).join(' · ')}</div>
              {invoice.client.gstin && (
                <div style={{ fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>GSTIN: {invoice.client.gstin}</div>
              )}
            </div>
          </div>

          <div style={{ ...glassCard, padding: '18px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Issue Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>{formatDisplayDate(invoice.issueDate)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Due Date</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>{formatDisplayDate(invoice.dueDate)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
              <span style={{ color: muted }}>Place of Supply</span>
              <span style={{ fontWeight: 600 }}>{PlaceOfSupplyMeta(invoice.placeOfSupply)}</span>
            </div>
          </div>
        </div>

        {/* Main Glass Invoice Panel */}
        <div style={{ ...glassCard, padding: '22px 26px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1.5px solid rgba(2, 132, 199, 0.35)' }}>
                <th style={{ padding: '8px 6px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: accent, textAlign: 'left' }}>DESCRIPTION</th>
                <th style={{ padding: '8px 6px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: accent, textAlign: 'right', width: 48 }}>QTY</th>
                <th style={{ padding: '8px 6px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: accent, textAlign: 'right', width: 90 }}>RATE</th>
                <th style={{ padding: '8px 6px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: accent, textAlign: 'right', width: 54 }}>DISC.</th>
                <th style={{ padding: '8px 6px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: accent, textAlign: 'right', width: 52 }}>GST</th>
                <th style={{ padding: '8px 6px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: accent, textAlign: 'right', width: 108 }}>AMOUNT</th>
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
                    <td style={{ padding: '12px 6px', fontSize: 12.5 }}>
                      <div style={{ fontWeight: 600, color: ink }}>{item.description || 'Line item'}</div>
                      {item.hsnSac && (
                        <div style={{ fontSize: 10, color: muted, fontFamily: '"JetBrains Mono", monospace', marginTop: 2 }}>
                          HSN/SAC {item.hsnSac}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{item.quantity}</td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>{formatCurrency(item.unitPrice, invoice.currency)}</td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>{item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}</td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 11.5, color: muted }}>{invoice.taxMode === 'none' ? '—' : `${item.gstRate}%`}</td>
                    <td style={{ padding: '12px 6px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12.5, fontWeight: 700 }}>{formatCurrency(calc?.lineTotal ?? 0, invoice.currency)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="invoice-print-block" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
            <div style={{ width: 288 }}>
              <TaxSummaryLines
                invoice={invoice}
                totals={totals}
                mutedColor={muted}
                textColor={ink}
                borderColor={border}
              />
              <div
                style={{
                  marginTop: 10,
                  padding: '13px 16px',
                  borderRadius: 12,
                  background: 'linear-gradient(120deg, #0284C7 0%, #6366F1 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '0 10px 22px rgba(2, 132, 199, 0.25)',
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
            headerBg="rgba(2, 132, 199, 0.1)"
            headerText="#0369A1"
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
    </div>
  );
}
