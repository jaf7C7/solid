export type Unit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'mi';

// convert converts a length from one unit to another.
export function convert(value: number, from: Unit, to: Unit): number {
  if (from === to) return value;

  if (from === 'mm' && to === 'cm') return value / 10;
  if (from === 'cm' && to === 'mm') return value * 10;
  if (from === 'cm' && to === 'm') return value / 100;
  if (from === 'm' && to === 'cm') return value * 100;
  if (from === 'mm' && to === 'm') return value / 1000;
  if (from === 'm' && to === 'mm') return value * 1000;
  if (from === 'm' && to === 'km') return value / 1000;
  if (from === 'km' && to === 'm') return value * 1000;
  if (from === 'in' && to === 'cm') return value * 2.54;
  if (from === 'cm' && to === 'in') return value / 2.54;
  if (from === 'ft' && to === 'in') return value * 12;
  if (from === 'in' && to === 'ft') return value / 12;
  if (from === 'ft' && to === 'm') return value * 0.3048;
  if (from === 'm' && to === 'ft') return value / 0.3048;
  if (from === 'mi' && to === 'km') return value * 1.609344;
  if (from === 'km' && to === 'mi') return value / 1.609344;

  throw new Error(`don't know how to convert ${from} to ${to}`);
}
