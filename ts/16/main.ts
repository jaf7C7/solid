import { convert, type Unit } from './convert.ts';

const conversions: Array<[number, Unit, Unit]> = [
  [25, 'mm', 'cm'],
  [1.8, 'm', 'ft'],
  [12, 'in', 'cm'],
  [26.2, 'mi', 'km'],
  [6, 'ft', 'cm'],
  [5, 'km', 'ft'],
  [3, 'in', 'mm'],
];

for (const [value, from, to] of conversions) {
  try {
    console.log(`${value} ${from} = ${Number(convert(value, from, to).toFixed(4))} ${to}`);
  } catch (err) {
    console.log(`${value} ${from} -> ${to}: error: ${(err as Error).message}`);
  }
}
