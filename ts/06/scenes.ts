import type { SmartDevice } from './devices.ts';

export function movieNight(devices: SmartDevice[]): void {
  for (const d of devices) {
    d.setBrightness(20);
    d.setColour('#ff9e40');
  }
}

export function goodNight(devices: SmartDevice[]): void {
  for (const d of devices) {
    d.turnOff();
    d.setTargetTemperature(16);
  }
}

export function lowBatteries(devices: SmartDevice[], threshold: number): string[] {
  return devices.filter((d) => (d.batteryPercent() ?? 100) < threshold).map((d) => d.name);
}
