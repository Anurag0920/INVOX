import React, { useMemo } from 'react';
import type { Invoice } from '../../types/invoice';
import { calculateInvoiceTotals } from '../../utils/calculations';
import { Abstract3DTemplate } from './Abstract3DTemplate';
import { Aurora3DTemplate } from './Aurora3DTemplate';
import { ColorPopTemplate } from './ColorPopTemplate';
import { CorporateBlueTemplate } from './CorporateBlueTemplate';
import { CreativeAgencyTemplate } from './CreativeAgencyTemplate';
import { CreativeStudioTemplate } from './CreativeStudioTemplate';
import { EditorialTemplate } from './EditorialTemplate';
import { GlassStudioTemplate } from './GlassStudioTemplate';
import { GradientFlowTemplate } from './GradientFlowTemplate';
import { MidnightLuxeTemplate } from './MidnightLuxeTemplate';
import { MinimalProTemplate } from './MinimalProTemplate';
import { ModernGradientTemplate } from './ModernGradientTemplate';
import { NeonEdgeTemplate } from './NeonEdgeTemplate';
import { PastelDreamTemplate } from './PastelDreamTemplate';
import { RoyalBlackTemplate } from './RoyalBlackTemplate';
import { SwissModernTemplate } from './SwissModernTemplate';

export interface InvoiceDocumentProps {
  invoice: Invoice;
  innerRef?: React.Ref<HTMLDivElement>;
}

export const InvoiceDocument = React.memo(function InvoiceDocument({
  invoice,
  innerRef,
}: InvoiceDocumentProps) {
  const totals = useMemo(
    () => calculateInvoiceTotals(invoice.items, invoice.taxMode, invoice.shippingCharges),
    [invoice.items, invoice.taxMode, invoice.shippingCharges]
  );

  const renderTemplate = () => {
    switch (invoice.templateId) {
      case 'royal-black':
        return <RoyalBlackTemplate invoice={invoice} totals={totals} />;
      case 'modern-gradient':
        return <ModernGradientTemplate invoice={invoice} totals={totals} />;
      case 'editorial':
        return <EditorialTemplate invoice={invoice} totals={totals} />;
      case 'corporate-blue':
        return <CorporateBlueTemplate invoice={invoice} totals={totals} />;
      case 'creative-studio':
        return <CreativeStudioTemplate invoice={invoice} totals={totals} />;
      case '3d-aurora':
        return <Aurora3DTemplate invoice={invoice} totals={totals} />;
      case 'neon-edge':
        return <NeonEdgeTemplate invoice={invoice} totals={totals} />;
      case 'color-pop':
        return <ColorPopTemplate invoice={invoice} totals={totals} />;
      case 'glass-studio':
        return <GlassStudioTemplate invoice={invoice} totals={totals} />;
      case 'gradient-flow':
        return <GradientFlowTemplate invoice={invoice} totals={totals} />;
      case 'creative-agency':
        return <CreativeAgencyTemplate invoice={invoice} totals={totals} />;
      case 'pastel-dream':
        return <PastelDreamTemplate invoice={invoice} totals={totals} />;
      case '3d-abstract':
        return <Abstract3DTemplate invoice={invoice} totals={totals} />;
      case 'midnight-luxe':
        return <MidnightLuxeTemplate invoice={invoice} totals={totals} />;
      case 'swiss-modern':
        return <SwissModernTemplate invoice={invoice} totals={totals} />;
      case 'minimal-pro':
      default:
        return <MinimalProTemplate invoice={invoice} totals={totals} />;
    }
  };

  return (
    <div ref={innerRef} className="inline-block bg-white" data-testid="invoice-document">
      {renderTemplate()}
    </div>
  );
});
