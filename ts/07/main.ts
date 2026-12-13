import { latestMovements, movementCount } from './dashboard.ts';
import { HighVolumeInventory, Inventory } from './inventory.ts';

for (const inventory of [new Inventory(), new HighVolumeInventory()]) {
  console.log(`${inventory.constructor.name}:`);
  inventory.receive('BOLT-M6', 500);
  inventory.receive('NUT-M6', 500);
  inventory.ship('BOLT-M6', 120);
  inventory.ship('NUT-M6', 80);
  inventory.receive('WASHER', 1000);

  console.log('  latest 2:', latestMovements(inventory, 2).join(', '));
  console.log('  latest 2 again:', latestMovements(inventory, 2).join(', '));
  console.log('  movements recorded:', movementCount(inventory));
}
