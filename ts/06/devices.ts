export interface SmartDevice {
  readonly name: string;
  turnOn(): void;
  turnOff(): void;
  isOn(): boolean;
  setBrightness(percent: number): void;
  setColour(hex: string): void;
  setTargetTemperature(celsius: number): void;
  batteryPercent(): number | null;
  status(): string;
}

export class Bulb implements SmartDevice {
  readonly name: string;
  private on = false;
  private brightness = 100;
  private colour = '#ffffff';

  constructor(name: string) {
    this.name = name;
  }

  turnOn(): void {
    this.on = true;
  }
  turnOff(): void {
    this.on = false;
  }
  isOn(): boolean {
    return this.on;
  }
  setBrightness(percent: number): void {
    this.brightness = Math.max(1, Math.min(100, percent));
  }
  setColour(hex: string): void {
    this.colour = hex;
  }
  setTargetTemperature(_celsius: number): void {}
  batteryPercent(): number | null {
    return null;
  }
  status(): string {
    return this.on ? `on, ${this.brightness}%, ${this.colour}` : 'off';
  }
}

export class Plug implements SmartDevice {
  readonly name: string;
  private on = false;

  constructor(name: string) {
    this.name = name;
  }

  turnOn(): void {
    this.on = true;
  }
  turnOff(): void {
    this.on = false;
  }
  isOn(): boolean {
    return this.on;
  }
  setBrightness(_percent: number): void {}
  setColour(_hex: string): void {}
  setTargetTemperature(_celsius: number): void {}
  batteryPercent(): number | null {
    return null;
  }
  status(): string {
    return this.on ? 'on' : 'off';
  }
}

export class Thermostat implements SmartDevice {
  readonly name: string;
  private on = true;
  private target = 19;
  private battery: number;

  constructor(name: string, battery: number) {
    this.name = name;
    this.battery = battery;
  }

  turnOn(): void {
    this.on = true;
  }
  turnOff(): void {
    this.on = false;
  }
  isOn(): boolean {
    return this.on;
  }
  setBrightness(_percent: number): void {}
  setColour(_hex: string): void {}
  setTargetTemperature(celsius: number): void {
    this.target = celsius;
  }
  batteryPercent(): number | null {
    return this.battery;
  }
  status(): string {
    return this.on ? `heating to ${this.target}°C, battery ${this.battery}%` : 'off';
  }
}
