import { ForecastClient } from './forecastClient.ts';

export interface Garden {
  owner: string;
  lat: number;
  lon: number;
  tenderPlants: boolean;
}

// GardenAlerts warns gardeners about frost and heavy rain in the next 3 days.
export class GardenAlerts {
  private forecasts = new ForecastClient();

  async alertsFor(garden: Garden): Promise<string[]> {
    const days = await this.forecasts.daily(garden.lat, garden.lon, 3);
    const alerts: string[] = [];
    for (const day of days) {
      if (day.minC <= 0 && garden.tenderPlants) {
        alerts.push(`${day.date}: frost (${day.minC}°C), cover tender plants`);
      } else if (day.minC <= -3) {
        alerts.push(`${day.date}: hard frost (${day.minC}°C), protect pots and taps`);
      }
      if (day.rainMm >= 25) {
        alerts.push(`${day.date}: heavy rain (${day.rainMm}mm), check drainage`);
      }
    }
    return alerts;
  }
}
