// sendSms sends a text message through the SMS provider's HTTP API.
export async function sendSms(to, text) {
  const apiKey = process.env.SMS_API_KEY;
  if (!apiKey) {
    throw new Error('SMS_API_KEY is not set');
  }
  const res = await fetch('https://sms.example.com/v1/messages', {
    method: 'POST',
    headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({ to, text }),
  });
  if (!res.ok) {
    throw new Error(`SMS provider returned ${res.status}`);
  }
}
