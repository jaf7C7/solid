export interface DayForecast {
  date: string;
  minC: number;
  maxC: number;
  rainMm: number;
}

// ForecastClient fetches daily forecasts from the weather service's HTTP API.
export class ForecastClient {
  private baseUrl = 'http://localhost:8091/v2';

  async daily(lat: number, lon: number, days: number): Promise<DayForecast[]> {
    const res = await fetch(`${this.baseUrl}/daily?lat=${lat}&lon=${lon}&days=${days}`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      throw new Error(`forecast service returned ${res.status}`);
    }
    return (await res.json()) as DayForecast[];
  }
}
