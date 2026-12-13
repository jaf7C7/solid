export interface Customer {
  name: string;
  loyaltyYears: number;
  country: 'GB' | 'IE' | 'FR';
}

export interface Quote {
  netPence: number;
  discountPence: number;
  vatPence: number;
  totalPence: number;
}

const VAT: Record<Customer['country'], number> = { GB: 0.2, IE: 0.23, FR: 0.2 };

// quote prices a basket for a customer.
export function quote(netPence: number, customer: Customer): Quote {
  let discountPence = 0;
  if (process.env.FEATURE_LOYALTY_DISCOUNT === 'on' && customer.loyaltyYears >= 2) {
    discountPence = Math.round(netPence * 0.05);
  }

  const taxable = netPence - discountPence;
  const rate = process.env.OSS_VAT === 'on' ? VAT[customer.country] : VAT.GB;
  const vatPence = Math.round(taxable * rate);

  return { netPence, discountPence, vatPence, totalPence: taxable + vatPence };
}
