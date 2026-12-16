import React from 'react';
import { ProductLandingTemplate } from '../components/ProductLandingTemplate';
import { BABYNAP_LANDING_CONFIG } from '../data/babynap';

interface BabyNapPageProps {
  onStickyCtaChange?: (visible: boolean) => void;
}

export const BabyNapPage: React.FC<BabyNapPageProps> = ({ onStickyCtaChange }) => {
  return (
    <ProductLandingTemplate config={BABYNAP_LANDING_CONFIG} onStickyCtaChange={onStickyCtaChange} />
  );
};
