import React from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { CurrencyCode, InvoiceItem, TaxMode } from '../../types/invoice';
import { GST_PRESET_RATES } from '../../utils/constants';
import { calculateItem } from '../../utils/calculations';
import { formatCurrency } from '../../utils/currency';

interface LineItemsEditorProps {
  items: InvoiceItem[];
  currency: CurrencyCode;
  taxMode: TaxMode;
  onChange: (next: InvoiceItem[]) => void;
  onAddItem: () => void;
}

export const LineItemsEditor = React.memo(function LineItemsEditor({
  items,
  currency,
  taxMode,
  onChange,
  onAddItem,
}: LineItemsEditorProps) {
  const updateItem = (id: string, patch: Partial<InvoiceItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    onChange(items.filter((item) => item.id !== id));
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    onChange(copy);
  };

  const inputClass =
    'w-full px-2.5 py-2 text-sm rounded-lg border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#0D0F13] text-[#17191D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#6577F7]/40';

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const calc = calculateItem(item, taxMode);
        const isCustomGst =
          taxMode !== 'none' &&
          !(GST_PRESET_RATES as readonly number[]).includes(item.gstRate);

        return (
          <div
            key={item.id}
            className="rounded-xl border border-[#E8EAED] dark:border-[#252A35] bg-white dark:bg-[#15181F] p-4 space-y-3"
          >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={`item-desc-${item.id}`}
                    className="block text-[11px] font-semibold text-[#777E87] mb-1"
                  >
                    Item {String(idx + 1).padStart(2, '0')} description
                  </label>
                  <input
                    id={`item-desc-${item.id}`}
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, { description: e.target.value })}
                    placeholder="Service or product description"
                    className={inputClass}
                  />
                </div>
                <div className="flex items-center gap-0.5 pt-5 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label={`Move item ${idx + 1} up`}
                    className="p-1.5 rounded-md text-[#777E87] hover:text-[#17191D] dark:hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === items.length - 1}
                    aria-label={`Move item ${idx + 1} down`}
                    className="p-1.5 rounded-md text-[#777E87] hover:text-[#17191D] dark:hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={items.length <= 1}
                    aria-label={`Remove item ${idx + 1}`}
                    className="p-1.5 rounded-md text-[#777E87] hover:text-red-600 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                <div>
                  <label
                    htmlFor={`item-hsn-${item.id}`}
                    className="block text-[11px] font-semibold text-[#777E87] mb-1"
                  >
                    HSN/SAC
                  </label>
                  <input
                    id={`item-hsn-${item.id}`}
                    type="text"
                    value={item.hsnSac || ''}
                    onChange={(e) => updateItem(item.id, { hsnSac: e.target.value })}
                    placeholder="998314"
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`item-qty-${item.id}`}
                    className="block text-[11px] font-semibold text-[#777E87] mb-1"
                  >
                    Qty
                  </label>
                  <input
                    id={`item-qty-${item.id}`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(item.id, {
                        quantity: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className={`${inputClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`item-price-${item.id}`}
                    className="block text-[11px] font-semibold text-[#777E87] mb-1"
                  >
                    Unit Price
                  </label>
                  <input
                    id={`item-price-${item.id}`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    value={item.unitPrice}
                    onChange={(e) =>
                      updateItem(item.id, {
                        unitPrice: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className={`${inputClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`item-disc-${item.id}`}
                    className="block text-[11px] font-semibold text-[#777E87] mb-1"
                  >
                    Discount %
                  </label>
                  <input
                    id={`item-disc-${item.id}`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="100"
                    step="0.5"
                    value={item.discountPercent}
                    onChange={(e) =>
                      updateItem(item.id, {
                        discountPercent: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                      })
                    }
                    className={`${inputClass} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`item-gst-${item.id}`}
                    className="block text-[11px] font-semibold text-[#777E87] mb-1"
                  >
                    GST %
                  </label>
                  <select
                    id={`item-gst-${item.id}`}
                    disabled={taxMode === 'none'}
                    value={isCustomGst ? 'custom' : String(item.gstRate)}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === 'custom') {
                        updateItem(item.id, { gstRate: 15 });
                      } else {
                        updateItem(item.id, { gstRate: Number(val) });
                      }
                    }}
                    className={`${inputClass} font-mono disabled:opacity-45 cursor-pointer`}
                  >
                    {GST_PRESET_RATES.map((rate) => (
                      <option key={rate} value={rate}>
                        {rate}%
                      </option>
                    ))}
                    <option value="custom">Custom</option>
                  </select>
                </div>
              </div>

              {isCustomGst && (
                <div className="flex items-center gap-2">
                  <label htmlFor={`item-custom-gst-${item.id}`} className="text-xs text-[#777E87]">
                    Custom GST rate (%):
                  </label>
                  <input
                    id={`item-custom-gst-${item.id}`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="100"
                    step="0.5"
                    value={item.gstRate}
                    onChange={(e) =>
                      updateItem(item.id, {
                        gstRate: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                      })
                    }
                    className="w-24 px-2 py-1 text-xs font-mono rounded-md border border-[#E8EAED] dark:border-[#252A35] bg-[#F7F8FA] dark:bg-[#0D0F13]"
                  />
                </div>
              )}

              <div className="pt-2 border-t border-[#E8EAED] dark:border-[#252A35] flex items-center justify-between text-xs">
                <span className="text-[#777E87] font-mono tabular-nums">
                  Taxable {formatCurrency(calc.taxableAmount, currency)}
                  {taxMode !== 'none' ? ` · Tax ${formatCurrency(calc.taxAmount, currency)}` : ''}
                </span>
                <span className="font-mono tabular-nums font-bold text-[#17191D] dark:text-white">
                  {formatCurrency(calc.lineTotal, currency)}
                </span>
              </div>
            </div>
        );
      })}

      <button
        type="button"
        onClick={onAddItem}
        className="w-full py-2.5 rounded-xl border border-dashed border-[#C7CCD6] dark:border-[#323947] hover:border-[#6577F7] hover:text-[#6577F7] text-sm font-medium text-[#5B626D] dark:text-[#B4BAC5] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add line item</span>
      </button>
    </div>
  );
});
