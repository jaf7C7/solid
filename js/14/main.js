import { Dataset, TextDataset } from './dataset.js';
import { summarise } from './stats.js';

const readings = [18.5, 19.25, 21, 22.75, 20.5];
const exported = '18.5\n19.25\n21\n22.75\n20.5\n';

console.log('Dataset:    ', JSON.stringify(summarise(new Dataset(readings))));
console.log('TextDataset:', JSON.stringify(summarise(new TextDataset(exported))));
