export type Carrier =
  | { kind: 'royal-mail'; service: 'first' | 'second' }
  | { kind: 'dpd'; nextDay: boolean }
  | { kind: 'click-and-collect'; storeId: string };

// shippingCostPence returns what it costs to send a parcel of the given weight.
export function shippingCostPence(carrier: Carrier, weightGrams: number): number {
  switch (carrier.kind) {
    case 'royal-mail': {
      const base = carrier.service === 'first' ? 135 : 85;
      return base + Math.ceil(weightGrams / 250) * 60;
    }
    case 'dpd':
      return (carrier.nextDay ? 899 : 599) + Math.max(0, Math.ceil((weightGrams - 2000) / 1000)) * 100;
    case 'click-and-collect':
      return 0;
    default: {
      const unknown: never = carrier;
      throw new Error(`unknown carrier ${JSON.stringify(unknown)}`);
    }
  }
}

export function trackingUrl(carrier: Carrier, reference: string): string | null {
  switch (carrier.kind) {
    case 'royal-mail':
      return `https://www.royalmail.com/track-your-item#/tracking-results/${reference}`;
    case 'dpd':
      return `https://track.dpd.co.uk/parcels/${reference}`;
    case 'click-and-collect':
      return null;
    default: {
      const unknown: never = carrier;
      throw new Error(`unknown carrier ${JSON.stringify(unknown)}`);
    }
  }
}

export function describe(carrier: Carrier): string {
  switch (carrier.kind) {
    case 'royal-mail':
      return `Royal Mail ${carrier.service} class`;
    case 'dpd':
      return carrier.nextDay ? 'DPD next day' : 'DPD standard';
    case 'click-and-collect':
      return `Collect from store ${carrier.storeId}`;
    default: {
      const unknown: never = carrier;
      throw new Error(`unknown carrier ${JSON.stringify(unknown)}`);
    }
  }
}
