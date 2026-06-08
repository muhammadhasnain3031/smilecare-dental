export interface InsuranceProvider {
  name: string;
  logo: string;
}

export const insuranceProviders: InsuranceProvider[] = [
  { name: 'Jubilee Insurance', logo: 'https://picsum.photos/seed/jubilee/200/100' },
  { name: 'EFU Health', logo: 'https://picsum.photos/seed/efu/200/100' },
  { name: 'State Life', logo: 'https://picsum.photos/seed/statelife/200/100' },
  { name: 'Adamjee Insurance', logo: 'https://picsum.photos/seed/adamjee/200/100' },
  { name: 'TPL Insurance', logo: 'https://picsum.photos/seed/tpl/200/100' },
  { name: 'Pak-Qatar Takaful', logo: 'https://picsum.photos/seed/pakqatar/200/100' },
];

export const paymentMethods: string[] = [
  'Cash',
  'Credit / Debit Cards',
  'Bank Transfer',
  'EMI / Installment Plans',
  'Mobile Wallets',
];
