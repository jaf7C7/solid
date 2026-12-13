import { type Garden, GardenAlerts } from './gardenAlerts.ts';

const gardens: Garden[] = [
  { owner: 'Ada', lat: 51.5, lon: -0.12, tenderPlants: true },
  { owner: 'Alan', lat: 57.1, lon: -2.1, tenderPlants: false },
];

const alerts = new GardenAlerts();
for (const garden of gardens) {
  try {
    const list = await alerts.alertsFor(garden);
    console.log(`${garden.owner}: ${list.join('; ') || 'no alerts'}`);
  } catch (err) {
    console.log(`${garden.owner}: error: ${(err as Error).message}`);
  }
}
