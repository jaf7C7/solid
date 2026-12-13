import { sendSms } from './smsGateway.js';

function nextDay(isoDate) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

// sendReminders texts everyone with an appointment tomorrow who hasn't been
// reminded yet, and returns a line describing what happened for each.
export async function sendReminders(appointments, today) {
  const tomorrow = nextDay(today);
  const log = [];

  for (const appt of appointments) {
    if (appt.date !== tomorrow) continue;
    if (appt.reminded) {
      log.push(`skipped ${appt.name}: already reminded`);
      continue;
    }
    if (!appt.phone) {
      log.push(`skipped ${appt.name}: no phone number`);
      continue;
    }
    try {
      await sendSms(appt.phone, `Hi ${appt.name}, reminder: ${appt.service} tomorrow at ${appt.time}. Reply C to cancel.`);
      appt.reminded = true;
      log.push(`reminded ${appt.name}`);
    } catch (err) {
      log.push(`failed to remind ${appt.name}: ${err.message}`);
    }
  }
  return log;
}
