import { Bulb, Plug, type SmartDevice, Thermostat } from './devices.ts';
import { goodNight, lowBatteries, movieNight } from './scenes.ts';

const home: SmartDevice[] = [new Bulb('Lounge lamp'), new Plug('TV plug'), new Thermostat('Hallway', 12)];
for (const d of home) d.turnOn();

const show = (label: string): void => {
  console.log(label);
  for (const d of home) console.log(`  ${d.name.padEnd(12)} ${d.status()}`);
};

show('evening:');
movieNight(home);
show('movie night:');
goodNight(home);
show('good night:');
console.log('low batteries:', lowBatteries(home, 20).join(', ') || 'none');
