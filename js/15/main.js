import { sendReminders } from './reminders.js';

const appointments = [
  { name: 'Ada', phone: '+447700900001', service: 'haircut', date: '2026-03-06', time: '10:00' },
  { name: 'Alan', phone: '+447700900002', service: 'beard trim', date: '2026-03-06', time: '11:30', reminded: true },
  { name: 'Grace', service: 'haircut', date: '2026-03-06', time: '14:00' },
  { name: 'Linus', phone: '+447700900004', service: 'haircut', date: '2026-03-09', time: '09:00' },
];

for (const line of await sendReminders(appointments, '2026-03-05')) {
  console.log(line);
}
