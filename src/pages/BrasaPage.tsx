import React from 'react';
import { ProductLandingTemplate } from '../components/ProductLandingTemplate';
import { BRASA_LANDING_CONFIG } from '../data/brasa';

interface BrasaPageProps {
  onStickyCtaChange?: (visible: boolean) => void;
}

export const BrasaPage: React.FC<BrasaPageProps> = ({ onStickyCtaChange }) => {
  return <ProductLandingTemplate config={BRASA_LANDING_CONFIG} onStickyCtaChange={onStickyCtaChange} />;
};
