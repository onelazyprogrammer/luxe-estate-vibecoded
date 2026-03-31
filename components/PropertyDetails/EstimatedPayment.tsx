'use client';

import React from 'react';
import { Property } from '@/lib/properties';
import { useLanguage } from '@/context/LanguageContext';

export default function EstimatedPayment({ property }: { property: Property }) {
  const { t } = useLanguage();
  if (property.type === 'rent') return null;

  // Simple calculation: 20% down, 6% interest, 30 years
  const principal = property.price * 0.8;
  const monthlyRate = 0.06 / 12;
  const numberOfPayments = 30 * 12;
  const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
  const formattedPayment = Math.round(payment).toLocaleString();

  return (
    <div className="bg-mosque/5 p-6 rounded-xl border border-mosque/10 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-white rounded-full text-mosque shadow-sm flex items-center justify-center">
          <span className="material-icons">calculate</span>
        </div>
        <div>
          <h3 className="font-semibold text-nordic">{t.payment.title}</h3>
          <p className="text-sm text-nordic/60">
            {t.payment.startingFrom} <strong className="text-mosque">${formattedPayment}{t.propertyCard.perMonth}</strong> {t.payment.withDown}
          </p>
        </div>
      </div>
      <button className="whitespace-nowrap px-4 py-2 bg-white border border-nordic/10 rounded-lg text-sm font-semibold hover:border-mosque transition-colors text-nordic">
        {t.payment.calculateMortgage}
      </button>
    </div>
  );
}
