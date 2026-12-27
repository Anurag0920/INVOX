import React from 'react';
import type { TemplateId } from '../../types/invoice';

interface TemplateMiniPreviewProps {
  templateId: TemplateId;
  businessName?: string;
}

/**
 * Ultra-lightweight pure CSS/HTML invoice mockup used inside template cards.
 * Renders instantly with zero ResizeObserver, zero heavy DOM tables, and fixed A4 ratio.
 */
export const TemplateMiniPreview = React.memo(function TemplateMiniPreview({
  templateId,
  businessName = 'Meridian Design Co.',
}: TemplateMiniPreviewProps) {
  const brand = businessName.trim() || 'Your Studio';
  const initials = brand
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || 'IN';

  if (templateId === 'royal-black') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#17191D] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div className="bg-[#121316] text-[#F7F5F0] px-4 py-4 flex items-start justify-between border-b-2 border-[#C5A059]">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-sm bg-[#C5A059] text-[#121316] font-bold flex items-center justify-center text-[6px]">
              {initials}
            </span>
            <div>
              <div className="font-semibold text-[8px]">{brand}</div>
              <div className="text-[5.5px] text-[#A1A5AE]">GSTIN · Mumbai</div>
            </div>
          </div>
          <div className="text-right">
            <div className="font-serif text-[10px] tracking-tight text-[#F7F5F0]">Tax Invoice</div>
            <div className="font-mono text-[6px] text-[#C5A059]">INV-2026-0001</div>
          </div>
        </div>
        <div className="px-4 py-3 flex-1 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-[#E5DEC9]">
            <div>
              <div className="text-[5px] tracking-wider text-[#9C7F44] font-semibold">PREPARED FOR</div>
              <div className="font-semibold text-[7px] mt-0.5">Aurelia Hospitality</div>
              <div className="h-1 w-16 rounded-full bg-[#ECEAE4] mt-1" />
            </div>
            <div className="text-right space-y-1">
              <div className="h-1 w-12 rounded-full bg-[#ECEAE4] ml-auto" />
              <div className="h-1 w-10 rounded-full bg-[#ECEAE4] ml-auto" />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="grid grid-cols-6 pb-1 border-b border-[#C5A059]/60 text-[5px] font-semibold text-[#5A5346]">
              <span className="col-span-3">DESCRIPTION</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOTAL</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#F2EFE7]">
                <div className="col-span-3 flex items-center gap-1">
                  <span className={`h-1.5 rounded-full bg-[#D8D3C8] ${i === 0 ? 'w-20' : i === 1 ? 'w-16' : 'w-14'}`} />
                </div>
                <span className="text-right font-mono text-[6px]">1</span>
                <span className="text-right font-mono text-[6px]">18%</span>
                <span className="text-right font-mono font-semibold text-[6px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="ml-auto w-2/3 space-y-1">
              <div className="flex justify-between text-[5.5px] text-[#777E87]">
                <span>CGST + SGST</span>
                <span className="font-mono">₹32,562</span>
              </div>
              <div className="flex items-center justify-between bg-[#121316] text-[#F7F5F0] px-2 py-1.5 rounded-[2px]">
                <span className="text-[5.5px] text-[#C5A059] font-semibold tracking-wider">AMOUNT DUE</span>
                <span className="font-mono font-bold text-[7.5px]">₹2,13,462</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#E8E4DA] flex justify-between items-end">
              <div className="h-1 w-20 rounded-full bg-[#EAE6DC]" />
              <div className="w-10 border-t border-[#C5A059]/70 pt-0.5 text-center text-[5px] text-[#777E87]">
                Signatory
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'modern-gradient') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#181B2E] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div
          className="px-4 py-4 text-white flex items-start justify-between"
          style={{ background: 'linear-gradient(135deg, #5263E3 0%, #6577F7 55%, #8B5CF6 100%)' }}
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-md bg-white/20 font-bold flex items-center justify-center text-[6px]">
                {initials}
              </span>
              <span className="font-bold text-[8px]">{brand}</span>
            </div>
            <div className="text-[5.5px] text-white/80 mt-1">Tax Invoice · GST Compliant</div>
          </div>
          <div className="text-right">
            <div className="font-mono font-bold text-[7.5px]">INV-2026-0001</div>
            <div className="text-[5.5px] text-white/85 mt-0.5">₹2,13,462.00</div>
          </div>
        </div>
        <div className="px-4 py-3 flex-1 flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2 p-2 rounded-md bg-[#F5F7FF] border border-[#E3E7FC]">
            <div>
              <div className="text-[4.8px] text-[#6577F7] font-bold">BILL TO</div>
              <div className="font-semibold text-[6px] mt-0.5 truncate">Aurelia Hotels</div>
            </div>
            <div>
              <div className="text-[4.8px] text-[#6577F7] font-bold">ISSUED</div>
              <div className="font-mono text-[6px] mt-0.5">27 Dec 2026</div>
            </div>
            <div className="text-right">
              <div className="text-[4.8px] text-[#6577F7] font-bold">STATUS</div>
              <div className="text-[6px] font-semibold text-[#5263E3] mt-0.5">Unpaid</div>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="grid grid-cols-6 pb-1 border-b border-[#E3E7FC] text-[5px] font-bold text-[#6577F7]">
              <span className="col-span-3">SERVICE</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOTAL</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#F2F4FC]">
                <span className={`col-span-3 h-1.5 rounded-full bg-[#DCE1F7] ${i === 0 ? 'w-20' : i === 1 ? 'w-16' : 'w-12'}`} />
                <span className="text-right font-mono text-[6px]">1</span>
                <span className="text-right font-mono text-[6px]">18%</span>
                <span className="text-right font-mono font-semibold text-[6px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="ml-auto w-2/3 space-y-1">
              <div className="flex justify-between text-[5.5px] text-[#697089]">
                <span>CGST + SGST</span>
                <span className="font-mono">₹32,562</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 rounded-md bg-[#6577F7] text-white">
                <span className="text-[5.5px] font-semibold">Grand Total</span>
                <span className="font-mono font-bold text-[7.5px]">₹2,13,462</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#ECEEF8] flex justify-between items-end">
              <div className="h-1 w-20 rounded-full bg-[#E5E8F5]" />
              <div className="w-10 border-t border-[#CBD1EE] pt-0.5 text-center text-[5px] text-[#777E87]">
                Signatory
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'editorial') {
    return (
      <div className="w-full aspect-[210/297] bg-[#FBF8F2] text-[#25201B] flex flex-col overflow-hidden select-none text-[7px] leading-tight p-4">
        <div className="flex items-start justify-between pb-2.5 border-b border-[#D8CEBE]">
          <div>
            <div className="font-serif text-[12px] leading-none tracking-tight">Invoice</div>
            <div className="font-mono text-[5.5px] text-[#7E7060] mt-1">NO. INV-2026-0001</div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-[7.5px]">{brand}</div>
            <div className="text-[5.5px] text-[#7E7060]">Maharashtra · GST</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 py-2.5 border-b border-[#E7E0D3]">
          <div>
            <div className="text-[5px] tracking-widest text-[#8B7B68] font-semibold">BILLED TO</div>
            <div className="font-serif text-[7.5px] mt-0.5">Aurelia Hospitality</div>
          </div>
          <div className="text-right text-[5.5px] text-[#6D6052]">
            <div>Issued 27 Dec 2026</div>
            <div>Due 10 Jan 2027</div>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="grid grid-cols-6 pb-1 border-b border-[#5A4A3A]/50 text-[5px] font-semibold text-[#5A4A3A]">
            <span className="col-span-3">PARTICULARS</span>
            <span className="text-right">QTY</span>
            <span className="text-right">GST</span>
            <span className="text-right">AMT</span>
          </div>
          {[85, 62, 37].map((amt, i) => (
            <div key={i} className="grid grid-cols-6 items-center py-1.5 border-b border-[#EAE3D6]">
              <span className={`col-span-3 h-1.5 rounded-full bg-[#DDD5C7] ${i === 0 ? 'w-20' : i === 1 ? 'w-16' : 'w-14'}`} />
              <span className="text-right font-mono text-[6px]">1</span>
              <span className="text-right font-mono text-[6px]">18%</span>
              <span className="text-right font-mono font-semibold text-[6px]">₹{amt}k</span>
            </div>
          ))}
        </div>
        <div className="mt-auto space-y-2">
          <div className="ml-auto w-2/3 pt-2 border-t border-[#5A4A3A]/60 space-y-1">
            <div className="flex justify-between text-[5.5px] text-[#6D6052]">
              <span>Tax (CGST + SGST)</span>
              <span className="font-mono">₹32,562</span>
            </div>
            <div className="flex justify-between font-serif font-bold text-[8.5px]">
              <span>Total Payable</span>
              <span className="font-mono text-[7.5px]">₹2,13,462</span>
            </div>
          </div>
          <div className="pt-2 border-t border-[#E4DDD0] flex justify-between items-end">
            <div className="h-1 w-20 rounded-full bg-[#E1D9CB]" />
            <div className="w-10 border-t border-[#A99C8A] pt-0.5 text-center text-[5px] text-[#7E7060]">
              Signatory
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'corporate-blue') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#112238] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div className="bg-[#1E3A5F] text-white px-4 py-3.5 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-sm bg-white text-[#1E3A5F] font-bold flex items-center justify-center text-[6px]">
                {initials}
              </span>
              <span className="font-bold text-[8px]">{brand}</span>
            </div>
            <div className="text-[5.5px] text-[#B8C9DF] mt-1">Enterprise Tax Invoice</div>
          </div>
          <div className="text-right">
            <div className="text-[5px] tracking-widest text-[#B8C9DF]">GST INVOICE</div>
            <div className="font-mono font-bold text-[7px] mt-0.5">INV-2026-0001</div>
          </div>
        </div>
        <div className="bg-[#F4F7FA] px-4 py-2 border-b border-[#DCE5F0] grid grid-cols-3 text-[5.5px]">
          <div>
            <div className="text-[#5C738E] font-semibold">BILLING ENTITY</div>
            <div className="font-bold mt-0.5">Aurelia Hotels</div>
          </div>
          <div>
            <div className="text-[#5C738E] font-semibold">PLACE OF SUPPLY</div>
            <div className="font-semibold mt-0.5">Maharashtra (27)</div>
          </div>
          <div className="text-right">
            <div className="text-[#5C738E] font-semibold">TAX REGIME</div>
            <div className="font-semibold mt-0.5">CGST + SGST</div>
          </div>
        </div>
        <div className="px-4 py-3 flex-1 flex flex-col gap-2">
          <div className="border border-[#DCE5F0] rounded-[2px] overflow-hidden">
            <div className="bg-[#1E3A5F]/8 grid grid-cols-6 px-2 py-1 text-[5px] font-bold text-[#1E3A5F]">
              <span className="col-span-3">DESCRIPTION</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOTAL</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 px-2 py-1.5 border-t border-[#E6ECF3] items-center">
                <span className={`col-span-3 h-1.5 rounded-full bg-[#CBD5E1] ${i === 0 ? 'w-20' : i === 1 ? 'w-16' : 'w-12'}`} />
                <span className="text-right font-mono text-[6px]">1</span>
                <span className="text-right font-mono text-[6px]">18%</span>
                <span className="text-right font-mono font-semibold text-[6px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="ml-auto w-2/3 space-y-1">
              <div className="flex justify-between text-[5.5px] text-[#5C738E]">
                <span>GST Total</span>
                <span className="font-mono">₹32,562</span>
              </div>
              <div className="flex justify-between items-center bg-[#F4F7FA] border border-[#1E3A5F]/25 px-2 py-1.5">
                <span className="text-[5.5px] font-bold text-[#1E3A5F]">TOTAL DUE</span>
                <span className="font-mono font-bold text-[7.5px]">₹2,13,462</span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#DCE5F0] flex justify-between items-end">
              <div className="h-1 w-20 rounded-full bg-[#DCE5F0]" />
              <div className="w-10 border-t border-[#94A7BE] pt-0.5 text-center text-[5px] text-[#5C738E]">
                Signatory
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'creative-studio') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#111217] flex overflow-hidden select-none text-[7px] leading-tight">
        <div className="w-1.5 bg-[#4F46E5] shrink-0" />
        <div className="flex-1 p-4 flex flex-col">
          <div className="flex items-start justify-between pb-3 border-b border-[#E8EAED]">
            <div>
              <div className="text-[14px] font-black tracking-[-0.04em] leading-none">Invoice.</div>
              <div className="text-[5.5px] text-[#4F46E5] font-semibold mt-1">{brand}</div>
            </div>
            <div className="text-right font-mono text-[6px] text-[#646973]">
              <div className="font-bold text-[#111217]">INV-2026-0001</div>
              <div>27 Dec 2026</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 py-2.5 border-b border-[#E8EAED] text-[5.5px]">
            <div>
              <div className="text-[#4F46E5] font-bold">01 CLIENT</div>
              <div className="font-semibold mt-0.5 truncate">Aurelia Hotels</div>
            </div>
            <div>
              <div className="text-[#4F46E5] font-bold">02 SUPPLY</div>
              <div className="font-semibold mt-0.5">Maharashtra</div>
            </div>
            <div className="text-right">
              <div className="text-[#4F46E5] font-bold">03 TOTAL</div>
              <div className="font-mono font-bold mt-0.5">₹2,13,462</div>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#F1F2F6]">
                <span className="font-mono text-[5.5px] text-[#4F46E5] font-bold">0{i + 1}</span>
                <span className={`col-span-3 h-1.5 rounded-full bg-[#D9DCE6] ${i === 0 ? 'w-16' : i === 1 ? 'w-14' : 'w-11'}`} />
                <span className="text-right font-mono text-[5.5px] text-[#777E87]">18%</span>
                <span className="text-right font-mono font-bold text-[6px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="flex items-end justify-between pt-2 border-t-2 border-[#111217]">
              <span className="text-[5.5px] font-bold uppercase tracking-wider text-[#4F46E5]">Grand Total</span>
              <span className="font-mono font-black text-[9px] tracking-tight">₹2,13,462</span>
            </div>
            <div className="flex justify-between items-end pt-1">
              <div className="h-1 w-16 rounded-full bg-[#E5E7EB]" />
              <div className="w-10 border-t border-[#C7CCD6] pt-0.5 text-center text-[5px] text-[#777E87]">
                Signatory
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === '3d-aurora') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#1A1633] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div
          className="relative px-4 py-3.5 border-b border-[#E2DCF5] flex items-start justify-between gap-2 overflow-hidden"
          style={{ background: 'linear-gradient(125deg, #F5F2FF 0%, #E7F7FF 48%, #FCECF8 100%)' }}
        >
          <svg aria-hidden="true" viewBox="0 0 210 70" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
            <polygon points="145,0 210,0 210,60 130,38" fill="#8B5CF6" fillOpacity="0.18" />
            <polygon points="165,10 210,3 210,70 150,62" fill="#EC4899" fillOpacity="0.14" />
          </svg>
          <div className="relative flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-md bg-[#7C3AED] text-white font-bold flex items-center justify-center text-[6px]">
              {initials}
            </span>
            <div>
              <div className="font-bold text-[7.5px]">{brand}</div>
              <div className="text-[5px] text-[#5E587A]">GSTIN · Mumbai</div>
            </div>
          </div>
          <div
            className="relative bg-white rounded-md px-2 py-1.5 border border-[#7C3AED]/25 text-right"
            style={{ boxShadow: '2px 2px 0 rgba(124,58,237,0.16), 0 4px 10px rgba(88,28,135,0.12)' }}
          >
            <div className="text-[4.5px] font-bold tracking-wider text-[#7C3AED]">TAX INVOICE</div>
            <div className="font-mono font-bold text-[6px]">INV-2026-0001</div>
          </div>
        </div>
        <div className="px-3.5 py-2.5 flex-1 flex flex-col gap-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-md bg-[#FAF9FF] border border-[#E2DCF5] p-1.5">
              <div className="text-[4.5px] font-bold text-[#7C3AED]">BILLED TO</div>
              <div className="font-semibold text-[6px] mt-0.5 truncate">Aurelia Hotels</div>
            </div>
            <div className="rounded-md bg-[#F2FBFF] border border-[#C8EAF7] p-1.5 text-right">
              <div className="text-[4.5px] font-bold text-[#0891B2]">DUE DATE</div>
              <div className="font-mono text-[6px] mt-0.5">10 Jan 2027</div>
            </div>
          </div>
          <div className="space-y-1">
            <div
              className="grid grid-cols-6 px-1.5 py-1 rounded-t text-[4.8px] font-semibold text-white"
              style={{ background: 'linear-gradient(90deg, #7C3AED 0%, #6366F1 55%, #0891B2 100%)' }}
            >
              <span className="col-span-3">DESCRIPTION</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOTAL</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className={`grid grid-cols-6 items-center px-1.5 py-1 border-b border-[#E2DCF5] ${i === 1 ? 'bg-[#FBF9FF]' : ''}`}>
                <span className={`col-span-3 h-1.5 rounded-full bg-[#D9D1F5] ${i === 0 ? 'w-16' : i === 1 ? 'w-14' : 'w-11'}`} />
                <span className="text-right font-mono text-[5.5px]">1</span>
                <span className="text-right font-mono text-[5.5px]">18%</span>
                <span className="text-right font-mono font-bold text-[5.5px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div
              className="ml-auto w-2/3 px-2 py-1.5 rounded-md text-white flex justify-between items-center"
              style={{
                background: 'linear-gradient(125deg, #6D28D9 0%, #4F46E5 55%, #0891B2 100%)',
                boxShadow: '2px 2px 0 rgba(124,58,237,0.18)',
              }}
            >
              <span className="text-[4.8px] font-bold">TOTAL</span>
              <span className="font-mono font-bold text-[7px]">₹2,13,462</span>
            </div>
            <div className="pt-1.5 border-t border-[#E2DCF5] flex justify-between items-end">
              <div className="h-1 w-16 rounded-full bg-[#E5E0F5]" />
              <div className="w-9 border-t border-[#C4B8EE] pt-0.5 text-center text-[4.5px] text-[#5E587A]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'neon-edge') {
    return (
      <div className="w-full aspect-[210/297] bg-[#090B10] text-[#F4F7FB] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div
          className="h-1 w-full"
          style={{ background: 'linear-gradient(90deg, #00F5D4 0%, #3B82F6 50%, #FF2E93 100%)' }}
        />
        <div className="px-3.5 py-3 flex-1 flex flex-col gap-2.5">
          <div className="flex items-start justify-between pb-2 border-b border-[#222A3D]">
            <div className="flex items-center gap-1.5">
              <span
                className="w-4 h-4 rounded-md text-[#061015] font-extrabold flex items-center justify-center text-[6px]"
                style={{ background: 'linear-gradient(135deg, #00F5D4 0%, #0EA5E9 100%)' }}
              >
                {initials}
              </span>
              <div>
                <div className="font-bold text-[7.5px] text-white">{brand}</div>
                <div className="text-[4.8px] font-mono text-[#00F5D4]">GSTIN · ACTIVE</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[4.5px] font-bold tracking-widest text-[#FF2E93]">TAX INVOICE</div>
              <div className="font-mono font-bold text-[6.5px] text-white">INV-2026-0001</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-[#111520] border border-[#222A3D] border-l-2 border-l-[#00F5D4] rounded p-1.5">
              <div className="text-[4.5px] font-bold text-[#00F5D4]">BILLED TO</div>
              <div className="font-semibold text-[6px] mt-0.5 truncate">Aurelia Hotels</div>
            </div>
            <div className="bg-[#111520] border border-[#222A3D] border-l-2 border-l-[#FF2E93] rounded p-1.5 text-right">
              <div className="text-[4.5px] font-bold text-[#FF2E93]">DUE</div>
              <div className="font-mono text-[6px] mt-0.5">10 Jan 2027</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-6 pb-1 border-b border-[#00F5D4] text-[4.8px] font-bold text-[#00F5D4]">
              <span className="col-span-3">ITEM</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOTAL</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className={`grid grid-cols-6 items-center py-1 border-b border-[#222A3D] ${i === 1 ? 'bg-[#0E121B]' : ''}`}>
                <span className={`col-span-3 h-1.5 rounded-full bg-[#2A334B] ${i === 0 ? 'w-16' : i === 1 ? 'w-14' : 'w-11'}`} />
                <span className="text-right font-mono text-[5.5px] text-[#98A4BC]">1</span>
                <span className="text-right font-mono text-[5.5px] text-[#98A4BC]">18%</span>
                <span className="text-right font-mono font-bold text-[5.5px] text-white">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div
              className="ml-auto w-2/3 px-2 py-1.5 rounded-md bg-[#111520] border border-[#00F5D4] flex justify-between items-center"
              style={{ boxShadow: '0 0 10px rgba(0,245,212,0.22)' }}
            >
              <span className="text-[4.8px] font-bold text-[#00F5D4]">DUE</span>
              <span className="font-mono font-bold text-[7px] text-white">₹2,13,462</span>
            </div>
            <div className="pt-1.5 border-t border-[#222A3D] flex justify-between items-end">
              <div className="h-1 w-16 rounded-full bg-[#222A3D]" />
              <div className="w-9 border-t border-[#FF2E93] pt-0.5 text-center text-[4.5px] text-[#98A4BC]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'color-pop') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#111827] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div className="grid h-1.5" style={{ gridTemplateColumns: '2fr 1.2fr 0.9fr 0.6fr' }}>
          <div className="bg-[#FF5A36]" />
          <div className="bg-[#2563EB]" />
          <div className="bg-[#FFB800]" />
          <div className="bg-[#10B981]" />
        </div>
        <div className="px-3.5 py-3 flex-1 flex flex-col gap-2.5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-md bg-[#FF5A36] text-white font-bold flex items-center justify-center text-[6px]">
                {initials}
              </span>
              <div className="font-bold text-[7.5px] truncate max-w-[72px]">{brand}</div>
            </div>
            <div className="relative text-right">
              <span className="absolute -right-1 -top-1 w-7 h-7 rounded-full bg-[#FFF0B8]" aria-hidden="true" />
              <div className="relative font-extrabold text-[11px] leading-none tracking-tight">Invoice</div>
              <div className="relative mt-0.5 inline-block px-1.5 py-0.5 rounded-full bg-[#2563EB] text-white font-mono text-[4.5px] font-bold">
                INV-0001
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="p-1.5 rounded bg-[#FFF5F2] border border-[#FFD2C7]">
              <div className="text-[4.2px] font-extrabold text-[#FF5A36]">BILL TO</div>
              <div className="font-bold text-[5.5px] truncate mt-0.5">Aurelia</div>
            </div>
            <div className="p-1.5 rounded bg-[#FFFBEB] border border-[#FDE68A]">
              <div className="text-[4.2px] font-extrabold text-[#B45309]">DATES</div>
              <div className="font-mono text-[5px] mt-0.5">10 Jan</div>
            </div>
            <div className="p-1.5 rounded bg-[#ECFDF5] border border-[#A7F3D0]">
              <div className="text-[4.2px] font-extrabold text-[#047857]">STATUS</div>
              <div className="font-bold text-[5.5px] mt-0.5 text-[#047857]">Unpaid</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-6 pb-1 border-b-2 border-[#111827] text-[4.8px] font-extrabold">
              <span className="col-span-3">ITEM</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOTAL</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#E5E7EB]">
                <span className={`col-span-3 h-1.5 rounded-full ${i === 0 ? 'bg-[#FFD2C7] w-16' : i === 1 ? 'bg-[#BFDBFE] w-14' : 'bg-[#FDE68A] w-11'}`} />
                <span className="text-right font-mono text-[5.5px]">1</span>
                <span className="text-right font-mono text-[5.5px]">18%</span>
                <span className="text-right font-mono font-bold text-[5.5px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="ml-auto w-2/3 px-2 py-1.5 rounded-md bg-[#FF5A36] text-white flex justify-between items-center">
              <span className="text-[4.8px] font-extrabold">TOTAL</span>
              <span className="font-mono font-extrabold text-[7px]">₹2,13,462</span>
            </div>
            <div className="pt-1.5 border-t border-[#E5E7EB] flex justify-between items-end">
              <div className="h-1 w-16 rounded-full bg-[#E5E7EB]" />
              <div className="w-9 border-t border-[#2563EB] pt-0.5 text-center text-[4.5px] text-[#525B6B]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'glass-studio') {
    return (
      <div
        className="relative w-full aspect-[210/297] text-[#0F172A] flex flex-col overflow-hidden select-none text-[7px] leading-tight p-3 gap-2"
        style={{ background: 'linear-gradient(155deg, #EAF4FF 0%, #F4F0FF 52%, #E8FBF8 100%)' }}
      >
        <svg aria-hidden="true" viewBox="0 0 210 297" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
          <circle cx="178" cy="40" r="64" fill="#38BDF8" fillOpacity="0.32" />
          <circle cx="30" cy="100" r="56" fill="#A78BFA" fillOpacity="0.28" />
          <circle cx="170" cy="240" r="66" fill="#2DD4BF" fillOpacity="0.26" />
        </svg>
        <div
          className="relative rounded-lg px-2.5 py-2 flex items-start justify-between border border-white"
          style={{ backgroundColor: 'rgba(255,255,255,0.82)', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-md bg-[#0284C7] text-white font-bold flex items-center justify-center text-[6px]">
              {initials}
            </span>
            <div className="font-bold text-[7px] truncate max-w-[70px]">{brand}</div>
          </div>
          <div className="text-right">
            <div className="text-[4.5px] font-bold tracking-wider text-[#0284C7]">TAX INVOICE</div>
            <div className="font-mono font-bold text-[5.8px]">INV-2026-0001</div>
          </div>
        </div>
        <div className="relative grid grid-cols-2 gap-1.5">
          <div className="rounded-lg p-2 border border-white" style={{ backgroundColor: 'rgba(255,255,255,0.8)' }}>
            <div className="text-[4.5px] font-bold text-[#0284C7]">BILLED TO</div>
            <div className="font-bold text-[5.8px] mt-0.5 truncate">Aurelia Hotels</div>
          </div>
          <div className="rounded-lg p-2 border border-white text-right" style={{ backgroundColor: 'rgba(255,255,255,0.8)' }}>
            <div className="text-[4.5px] font-bold text-[#0284C7]">DUE</div>
            <div className="font-mono text-[5.8px] mt-0.5">10 Jan 2027</div>
          </div>
        </div>
        <div
          className="relative rounded-lg px-2 py-1.5 border border-white space-y-1 flex-1 flex flex-col"
          style={{ backgroundColor: 'rgba(255,255,255,0.82)' }}
        >
          <div className="grid grid-cols-6 pb-1 border-b border-slate-200 text-[4.5px] font-bold text-[#0284C7]">
            <span className="col-span-3">ITEM</span>
            <span className="text-right">QTY</span>
            <span className="text-right">GST</span>
            <span className="text-right">AMT</span>
          </div>
          {[85, 62, 37].map((amt, i) => (
            <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-slate-200/70">
              <span className={`col-span-3 h-1.5 rounded-full bg-slate-300/80 ${i === 0 ? 'w-14' : i === 1 ? 'w-12' : 'w-10'}`} />
              <span className="text-right font-mono text-[5.2px]">1</span>
              <span className="text-right font-mono text-[5.2px]">18%</span>
              <span className="text-right font-mono font-bold text-[5.2px]">₹{amt}k</span>
            </div>
          ))}
          <div className="mt-auto pt-2 flex justify-between items-center px-2 py-1.5 rounded-md bg-[#0284C7] text-white">
            <span className="text-[4.5px] font-bold">TOTAL</span>
            <span className="font-mono font-bold text-[6.8px]">₹2,13,462</span>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'gradient-flow') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#1E1B2E] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div
          className="relative px-3.5 pt-3.5 pb-6 text-white flex items-start justify-between"
          style={{ background: 'linear-gradient(115deg, #EC4899 0%, #F97316 42%, #8B5CF6 100%)' }}
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-md bg-white text-[#DB2777] font-bold flex items-center justify-center text-[6px]">
                {initials}
              </span>
              <span className="font-bold text-[7.5px]">{brand}</span>
            </div>
            <div className="text-[5px] text-white/85 mt-0.5">Tax Invoice</div>
          </div>
          <div className="text-right">
            <div className="font-mono font-bold text-[6.5px]">INV-2026-0001</div>
            <div className="text-[4.8px] text-white/85">Due 10 Jan</div>
          </div>
          <svg aria-hidden="true" viewBox="0 0 210 22" preserveAspectRatio="none" className="absolute left-0 right-0 bottom-0 w-full h-4">
            <path d="M0,10 C52,22 100,-2 150,11 C176,18 196,12 210,7 L210,22 L0,22 Z" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="px-3.5 py-2 flex-1 flex flex-col gap-2.5">
          <div className="grid grid-cols-3 gap-1.5 pb-2 border-b border-[#F0DFE9]">
            <div>
              <div className="text-[4.5px] font-bold text-[#DB2777]">BILLED TO</div>
              <div className="font-semibold text-[5.8px] truncate mt-0.5">Aurelia</div>
            </div>
            <div>
              <div className="text-[4.5px] font-bold text-[#EA580C]">ISSUED</div>
              <div className="font-mono text-[5.5px] mt-0.5">27 Dec</div>
            </div>
            <div className="text-right">
              <div className="text-[4.5px] font-bold text-[#7C3AED]">STATUS</div>
              <div className="text-[5.5px] font-bold mt-0.5">Unpaid</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-6 pb-1 border-b border-[#F0DFE9] text-[4.8px] font-bold text-[#DB2777]">
              <span className="col-span-3">SERVICE</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOTAL</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#F8EEF4]">
                <span className={`col-span-3 h-1.5 rounded-full bg-[#F3D8E6] ${i === 0 ? 'w-16' : i === 1 ? 'w-14' : 'w-11'}`} />
                <span className="text-right font-mono text-[5.5px]">1</span>
                <span className="text-right font-mono text-[5.5px]">18%</span>
                <span className="text-right font-mono font-bold text-[5.5px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div
              className="ml-auto w-2/3 px-2 py-1.5 rounded-full text-white flex justify-between items-center"
              style={{ background: 'linear-gradient(115deg, #EC4899 0%, #F97316 55%, #8B5CF6 100%)' }}
            >
              <span className="text-[4.8px] font-bold">TOTAL</span>
              <span className="font-mono font-bold text-[6.8px]">₹2,13,462</span>
            </div>
            <div className="pt-1.5 border-t border-[#F0DFE9] flex justify-between items-end">
              <div className="h-1 w-16 rounded-full bg-[#F3E2EC]" />
              <div className="w-9 border-t border-[#E6B8D1] pt-0.5 text-center text-[4.5px] text-[#645D79]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'creative-agency') {
    return (
      <div className="w-full aspect-[210/297] bg-white text-[#14161B] flex overflow-hidden select-none text-[7px] leading-tight">
        <div className="w-1.5 bg-[#E11D48] shrink-0 flex flex-col justify-between items-center py-2">
          <span className="w-1 h-1 rounded-full bg-white" />
          <span className="w-1 h-3 bg-[#0F1115]" />
        </div>
        <div className="flex-1 px-3 py-3 flex flex-col gap-2">
          <div className="flex items-start justify-between pb-2 border-b-2 border-[#0F1115]">
            <div>
              <div className="text-[14px] font-extrabold leading-none tracking-[-0.05em]">
                INVOICE<span className="text-[#E11D48]">.</span>
              </div>
              <div className="text-[4.5px] font-bold tracking-widest text-[#E11D48] mt-1">NO. INV-2026-0001</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-[6.5px] truncate max-w-[60px]">{brand}</div>
              <div className="text-[4.5px] text-[#5C616E]">GSTIN</div>
            </div>
          </div>
          <div className="bg-[#0F1115] text-white px-2 py-1.5 grid grid-cols-3 text-[4.5px]">
            <div>
              <div className="text-[#E11D48] font-bold">CLIENT</div>
              <div className="font-bold text-[5.5px] truncate">Aurelia</div>
            </div>
            <div>
              <div className="text-[#9BA1B0]">DUE</div>
              <div className="font-mono">10 Jan</div>
            </div>
            <div className="text-right">
              <div className="text-[#9BA1B0]">SUPPLY</div>
              <div>MH (27)</div>
            </div>
          </div>
          <div className="space-y-1.5 mt-1">
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#E2E4EA]">
                <span className="font-mono text-[4.8px] font-bold text-[#E11D48]">0{i + 1}</span>
                <span className={`col-span-3 h-1.5 rounded-full bg-[#D7DAE2] ${i === 0 ? 'w-14' : i === 1 ? 'w-12' : 'w-10'}`} />
                <span className="text-right font-mono text-[4.8px] text-[#5C616E]">18%</span>
                <span className="text-right font-mono font-bold text-[5.5px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="ml-auto w-2/3 bg-[#0F1115] border-l-4 border-l-[#E11D48] text-white px-2 py-1.5 flex justify-between items-baseline">
              <span className="text-[4.5px] font-bold tracking-wider">DUE</span>
              <span className="font-mono font-extrabold text-[7px]">₹2,13,462</span>
            </div>
            <div className="pt-1.5 border-t border-[#E2E4EA] flex justify-between items-end">
              <div className="h-1 w-14 rounded-full bg-[#E2E4EA]" />
              <div className="w-9 border-t border-[#0F1115] pt-0.5 text-center text-[4.5px] text-[#5C616E]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'pastel-dream') {
    return (
      <div className="relative w-full aspect-[210/297] bg-[#FDFBFE] text-[#2B2742] flex flex-col overflow-hidden select-none text-[7px] leading-tight p-3 gap-1.5">
        <div className="bg-white rounded-xl px-2.5 py-2 border border-[#EAE4F6] flex items-start justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-md bg-[#A78BFA] text-white font-bold flex items-center justify-center text-[6px]">
              {initials}
            </span>
            <div className="font-bold text-[7px] truncate max-w-[68px]">{brand}</div>
          </div>
          <div className="text-right">
            <span className="px-1.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D5BD0] text-[4.2px] font-bold">INVOICE</span>
            <div className="font-mono font-bold text-[5.5px] mt-0.5">INV-0001</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          <div className="rounded-lg p-1.5 bg-[#FFF3F7] border border-[#FBE0EA]">
            <div className="text-[4px] font-bold text-[#C25982]">TO</div>
            <div className="font-bold text-[5px] truncate">Aurelia</div>
          </div>
          <div className="rounded-lg p-1.5 bg-[#F4F0FF] border border-[#E5DCFF]">
            <div className="text-[4px] font-bold text-[#7058C4]">DUE</div>
            <div className="font-mono text-[5px]">10 Jan</div>
          </div>
          <div className="rounded-lg p-1.5 bg-[#EEFBF4] border border-[#D3F2E2]">
            <div className="text-[4px] font-bold text-[#2E8061]">TOTAL</div>
            <div className="font-mono font-bold text-[5px] text-[#1F5C45]">₹2.13L</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#EAE4F6] px-2 py-1.5 space-y-1 flex-1 flex flex-col">
          <div className="grid grid-cols-6 pb-1 border-b border-[#EAE4F6] text-[4.5px] font-bold text-[#8B7AE8]">
            <span className="col-span-3">ITEM</span>
            <span className="text-right">QTY</span>
            <span className="text-right">GST</span>
            <span className="text-right">AMT</span>
          </div>
          {[85, 62, 37].map((amt, i) => (
            <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#F2EEF9]">
              <span className={`col-span-3 h-1.5 rounded-full bg-[#E6DEF8] ${i === 0 ? 'w-14' : i === 1 ? 'w-12' : 'w-10'}`} />
              <span className="text-right font-mono text-[5.2px]">1</span>
              <span className="text-right font-mono text-[5.2px]">18%</span>
              <span className="text-right font-mono font-bold text-[5.2px]">₹{amt}k</span>
            </div>
          ))}
          <div
            className="mt-auto px-2 py-1.5 rounded-lg border border-[#DDD4FA] flex justify-between items-center"
            style={{ background: 'linear-gradient(125deg, #F0ECFF 0%, #FFEAF2 55%, #E7F9F0 100%)' }}
          >
            <span className="text-[4.5px] font-bold text-[#5A47A6]">GRAND TOTAL</span>
            <span className="font-mono font-extrabold text-[6.8px]">₹2,13,462</span>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === '3d-abstract') {
    return (
      <div className="w-full aspect-[210/297] bg-[#F8FBFF] text-[#0C1E33] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div
          className="relative px-3.5 py-3 border-b border-[#D7E7F5] flex items-start justify-between overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #EAF5FF 65%, #E0F2FE 100%)' }}
        >
          <svg aria-hidden="true" viewBox="0 0 210 64" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
            <g transform="translate(150, 8)">
              <polygon points="14,0 28,8 14,16 0,8" fill="#38BDF8" fillOpacity="0.32" />
              <polygon points="0,8 14,16 14,32 0,24" fill="#0284C7" fillOpacity="0.25" />
              <polygon points="28,8 14,16 14,32 28,24" fill="#0EA5E9" fillOpacity="0.16" />
            </g>
          </svg>
          <div className="relative flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-md bg-[#0EA5E9] text-white font-bold flex items-center justify-center text-[6px]">
              {initials}
            </span>
            <div className="font-bold text-[7px] truncate max-w-[66px]">{brand}</div>
          </div>
          <div
            className="relative bg-white rounded border border-[#0C1E33] px-1.5 py-1 text-right"
            style={{ boxShadow: '2.5px 2.5px 0 #0EA5E9' }}
          >
            <div className="text-[4.2px] font-extrabold text-[#0369A1]">INVOICE</div>
            <div className="font-mono font-bold text-[5.5px]">INV-0001</div>
          </div>
        </div>
        <div className="px-3.5 py-2.5 flex-1 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white rounded border border-[#D7E7F5] p-1.5" style={{ boxShadow: '2px 2px 0 #E0F2FE' }}>
              <div className="text-[4.2px] font-extrabold text-[#0369A1]">BILLED TO</div>
              <div className="font-bold text-[5.5px] truncate mt-0.5">Aurelia Hotels</div>
            </div>
            <div className="bg-white rounded border border-[#D7E7F5] p-1.5 text-right" style={{ boxShadow: '2px 2px 0 #E0E7FF' }}>
              <div className="text-[4.2px] font-extrabold text-[#0369A1]">DUE</div>
              <div className="font-mono font-bold text-[5.5px] mt-0.5">10 Jan</div>
            </div>
          </div>
          <div
            className="bg-white rounded border border-[#0C1E33] overflow-hidden"
            style={{ boxShadow: '2.5px 2.5px 0 #DBEAFE' }}
          >
            <div className="bg-[#0C1E33] text-white grid grid-cols-6 px-1.5 py-1 text-[4.5px] font-bold">
              <span className="col-span-3">ITEM</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">AMT</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className={`grid grid-cols-6 items-center px-1.5 py-1 border-t border-[#D7E7F5] ${i === 1 ? 'bg-[#F4F9FF]' : ''}`}>
                <span className={`col-span-3 h-1.5 rounded-full bg-[#C7DDF2] ${i === 0 ? 'w-14' : i === 1 ? 'w-12' : 'w-10'}`} />
                <span className="text-right font-mono text-[5.2px]">1</span>
                <span className="text-right font-mono text-[5.2px]">18%</span>
                <span className="text-right font-mono font-bold text-[5.2px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div
              className="ml-auto w-2/3 px-2 py-1.5 rounded bg-[#0EA5E9] text-white border border-[#0C1E33] flex justify-between items-center"
              style={{ boxShadow: '2.5px 2.5px 0 #0C1E33' }}
            >
              <span className="text-[4.8px] font-extrabold">TOTAL</span>
              <span className="font-mono font-extrabold text-[6.8px]">₹2,13,462</span>
            </div>
            <div className="pt-1.5 border-t border-[#D7E7F5] flex justify-between items-end">
              <div className="h-1 w-14 rounded-full bg-[#D7E7F5]" />
              <div className="w-9 border-t border-[#0C1E33] pt-0.5 text-center text-[4.5px] text-[#52657A]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'midnight-luxe') {
    return (
      <div className="w-full aspect-[210/297] bg-[#0B132B] text-[#F8F5EE] p-2 flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div className="flex-1 border border-[#D4AF37] p-2.5 flex flex-col gap-2">
          <div className="flex items-start justify-between pb-2 border-b border-[#2B3A63]">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 border border-[#D4AF37] bg-[#111C3B] text-[#D4AF37] font-serif font-bold flex items-center justify-center text-[5.8px]">
                {initials}
              </span>
              <div className="font-serif text-[7.5px] text-[#F8F5EE] truncate max-w-[66px]">{brand}</div>
            </div>
            <div className="text-right">
              <div className="font-serif text-[8.5px] text-[#D4AF37] leading-none">Tax Invoice</div>
              <div className="font-mono text-[5px] text-[#F8F5EE] mt-0.5">INV-2026-0001</div>
            </div>
          </div>
          <div className="bg-[#111C3B] border border-[#2B3A63] p-1.5 grid grid-cols-2 gap-1.5">
            <div>
              <div className="text-[4.2px] tracking-widest text-[#D4AF37] font-bold">PREPARED FOR</div>
              <div className="font-serif text-[6px] mt-0.5 truncate">Aurelia Hotels</div>
            </div>
            <div className="text-right border-l border-[#2B3A63] pl-1.5">
              <div className="text-[4.2px] text-[#A8B3CE]">DUE</div>
              <div className="font-mono text-[5.5px] mt-0.5">10 Jan 2027</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-6 py-1 border-y border-[#D4AF37] text-[4.5px] font-bold text-[#D4AF37]">
              <span className="col-span-3">PARTICULARS</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">AMT</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#2B3A63]">
                <span className={`col-span-3 h-1.5 rounded-full bg-[#2B3A63] ${i === 0 ? 'w-16' : i === 1 ? 'w-14' : 'w-11'}`} />
                <span className="text-right font-mono text-[5.2px] text-[#A8B3CE]">1</span>
                <span className="text-right font-mono text-[5.2px] text-[#A8B3CE]">18%</span>
                <span className="text-right font-mono font-bold text-[5.2px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="ml-auto w-2/3 bg-[#111C3B] border border-[#D4AF37] px-2 py-1.5 flex justify-between items-center">
              <span className="text-[4.5px] font-bold tracking-widest text-[#D4AF37]">DUE</span>
              <span className="font-mono font-bold text-[6.8px] text-[#F8F5EE]">₹2,13,462</span>
            </div>
            <div className="pt-1.5 border-t border-[#2B3A63] flex justify-between items-end">
              <div className="h-1 w-14 rounded-full bg-[#2B3A63]" />
              <div className="w-9 border-t border-[#D4AF37] pt-0.5 text-center text-[4.5px] text-[#A8B3CE]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'swiss-modern') {
    return (
      <div className="w-full aspect-[210/297] bg-[#FAFAF8] text-[#111111] flex flex-col overflow-hidden select-none text-[7px] leading-tight">
        <div className="h-1.5 bg-[#DC2626]" />
        <div className="px-3.5 py-3 flex-1 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b-2 border-[#111111] items-end">
            <div>
              <div className="font-mono text-[4.2px] font-bold text-[#DC2626]">01 / TAX INVOICE</div>
              <div className="font-extrabold text-[10px] leading-none tracking-tight mt-0.5">INV-0001</div>
            </div>
            <div className="border-l border-[#D4D4D0] pl-2">
              <div className="font-bold text-[6.5px] truncate">{brand}</div>
              <div className="text-[4.5px] text-[#595959]">GSTIN</div>
            </div>
          </div>
          <div className="grid grid-cols-3 border-b border-[#111111] pb-2 text-[4.8px]">
            <div className="border-r border-[#D4D4D0] pr-1.5">
              <div className="font-mono font-bold text-[#DC2626]">02 / CLIENT</div>
              <div className="font-bold text-[5.5px] truncate mt-0.5">Aurelia</div>
            </div>
            <div className="border-r border-[#D4D4D0] px-1.5">
              <div className="font-mono text-[#595959]">DUE</div>
              <div className="font-mono font-bold mt-0.5">10 Jan</div>
            </div>
            <div className="pl-1.5">
              <div className="font-mono text-[#595959]">STATUS</div>
              <div className="font-bold text-[#DC2626] mt-0.5">UNPAID</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="font-mono text-[4.2px] font-bold text-[#DC2626]">03 / CHARGES</div>
            <div className="grid grid-cols-6 py-1 border-t-2 border-b border-[#111111] text-[4.5px] font-extrabold">
              <span className="col-span-3">DESC</span>
              <span className="text-right">QTY</span>
              <span className="text-right">GST</span>
              <span className="text-right">TOT</span>
            </div>
            {[85, 62, 37].map((amt, i) => (
              <div key={i} className="grid grid-cols-6 items-center py-1 border-b border-[#D4D4D0]">
                <span className={`col-span-3 h-1.5 bg-[#D4D4D0] ${i === 0 ? 'w-16' : i === 1 ? 'w-14' : 'w-11'}`} />
                <span className="text-right font-mono text-[5.2px]">1</span>
                <span className="text-right font-mono text-[5.2px]">18%</span>
                <span className="text-right font-mono font-bold text-[5.2px]">₹{amt}k</span>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="grid grid-cols-2 items-end gap-1">
              <div className="font-mono text-[4px] font-bold text-[#DC2626]">04 / TOTAL</div>
              <div className="border-t-2 border-[#111111] border-b-2 border-b-[#DC2626] py-1 flex justify-between items-baseline">
                <span className="text-[4.5px] font-extrabold">DUE</span>
                <span className="font-mono font-extrabold text-[7px] text-[#DC2626]">₹2,13,462</span>
              </div>
            </div>
            <div className="pt-1 border-t border-[#D4D4D0] flex justify-between items-end">
              <div className="h-1 w-14 bg-[#D4D4D0]" />
              <div className="w-9 border-t border-[#111111] pt-0.5 text-center text-[4.5px] text-[#595959]">Signatory</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: minimal-pro
  return (
    <div className="w-full aspect-[210/297] bg-white text-[#17191D] flex flex-col overflow-hidden select-none text-[7px] leading-tight p-4">
      <div className="flex items-start justify-between pb-3 border-b border-[#E8EAED]">
        <div className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded-sm bg-[#17191D] text-white font-bold flex items-center justify-center text-[6px]">
            {initials}
          </span>
          <div>
            <div className="font-bold text-[7.5px]">{brand}</div>
            <div className="text-[5.2px] text-[#777E87]">GSTIN · Mumbai</div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-bold text-[8.5px] tracking-tight">Tax Invoice</div>
          <div className="font-mono text-[5.5px] text-[#777E87]">INV-2026-0001</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 py-2.5 border-b border-[#F1F3F6]">
        <div>
          <div className="text-[4.8px] tracking-wider text-[#777E87] font-semibold">BILLED TO</div>
          <div className="font-semibold text-[6.5px] mt-0.5">Aurelia Hospitality</div>
          <div className="h-1 w-16 rounded-full bg-[#EEF0F4] mt-1" />
        </div>
        <div className="text-right text-[5.5px] text-[#777E87] space-y-0.5">
          <div>Issued 27 Dec 2026</div>
          <div>Due 10 Jan 2027</div>
        </div>
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="grid grid-cols-6 pb-1 border-b border-[#17191D]/80 text-[5px] font-semibold text-[#5B626D]">
          <span className="col-span-3">DESCRIPTION</span>
          <span className="text-right">QTY</span>
          <span className="text-right">GST</span>
          <span className="text-right">AMOUNT</span>
        </div>
        {[85, 62, 37].map((amt, i) => (
          <div key={i} className="grid grid-cols-6 items-center py-1.5 border-b border-[#F1F3F6]">
            <span className={`col-span-3 h-1.5 rounded-full bg-[#E1E4EA] ${i === 0 ? 'w-20' : i === 1 ? 'w-16' : 'w-14'}`} />
            <span className="text-right font-mono text-[6px]">1</span>
            <span className="text-right font-mono text-[6px]">18%</span>
            <span className="text-right font-mono font-semibold text-[6px]">₹{amt}k</span>
          </div>
        ))}
      </div>
      <div className="mt-auto space-y-2">
        <div className="ml-auto w-2/3 space-y-1">
          <div className="flex justify-between text-[5.5px] text-[#777E87]">
            <span>Taxable</span>
            <span className="font-mono">₹1,80,900</span>
          </div>
          <div className="flex justify-between text-[5.5px] text-[#777E87]">
            <span>CGST + SGST</span>
            <span className="font-mono">₹32,562</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-[#17191D] font-bold text-[7.5px]">
            <span>Grand Total</span>
            <span className="font-mono">₹2,13,462</span>
          </div>
        </div>
        <div className="pt-2 border-t border-[#E8EAED] flex justify-between items-end">
          <div className="h-1 w-20 rounded-full bg-[#ECEEF2]" />
          <div className="w-10 border-t border-[#CBD0D8] pt-0.5 text-center text-[5px] text-[#777E87]">
            Signatory
          </div>
        </div>
      </div>
    </div>
  );
});
