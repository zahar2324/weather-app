import {
  getWeatherIconUrl,
  getTodayForecast,
  calculateTempRange,
  formatTemperature,
  formatVisibility,
  formatWindSpeed,
} from '@/utils/weather';
import { ForecastData } from '@/types/weather';

describe('Weather Utils', () => {
  describe('getWeatherIconUrl', () => {
    it('returns correct icon URL with default size', () => {
      const url = getWeatherIconUrl('01d');
      expect(url).toBe('https://openweathermap.org/img/wn/01d@2x.png');
    });

    it('returns correct icon URL with custom size', () => {
      const url = getWeatherIconUrl('01d', '4x');
      expect(url).toBe('https://openweathermap.org/img/wn/01d@4x.png');
    });
  });

  describe('formatTemperature', () => {
    it('formats temperature correctly', () => {
      expect(formatTemperature(20.5)).toBe('21°');
      expect(formatTemperature(15.2)).toBe('15°');
      expect(formatTemperature(-5.7)).toBe('-6°');
    });
  });

  describe('formatVisibility', () => {
    it('formats visibility in kilometers', () => {
      expect(formatVisibility(10000)).toBe('10.0 km');
      expect(formatVisibility(5000)).toBe('5.0 km');
      expect(formatVisibility(1500)).toBe('1.5 km');
    });
  });

  describe('formatWindSpeed', () => {
    it('formats wind speed correctly', () => {
      expect(formatWindSpeed(3.5)).toBe('3.5 m/s');
      expect(formatWindSpeed(10)).toBe('10 m/s');
    });
  });

  describe('calculateTempRange', () => {
    it('calculates temperature range correctly', () => {
      const temps = [15, 18, 20, 22, 25];
      const current = 20;
      const result = calculateTempRange(temps, current);

      expect(result.min).toBe(15);
      expect(result.max).toBe(25);
      expect(result.range).toBe(10);
    });

    it('handles single temperature', () => {
      const temps = [20];
      const current = 20;
      const result = calculateTempRange(temps, current);

      expect(result.min).toBe(20);
      expect(result.max).toBe(20);
      expect(result.range).toBe(1); // Default range when 0
    });
  });

  describe('getTodayForecast', () => {
    it('filters forecast for today only', () => {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const forecastData: ForecastData = {
        cod: '200',
        message: 0,
        cnt: 2,
        list: [
          {
            dt: Math.floor(today.getTime() / 1000),
            main: { temp: 20, feels_like: 19, temp_min: 18, temp_max: 22, pressure: 1013, humidity: 60 },
            weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
            clouds: { all: 0 },
            wind: { speed: 3.5, deg: 200 },
            visibility: 10000,
            pop: 0,
            dt_txt: today.toISOString(),
          },
          {
            dt: Math.floor(tomorrow.getTime() / 1000),
            main: { temp: 22, feels_like: 21, temp_min: 20, temp_max: 24, pressure: 1013, humidity: 65 },
            weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
            clouds: { all: 0 },
            wind: { speed: 4, deg: 210 },
            visibility: 10000,
            pop: 0,
            dt_txt: tomorrow.toISOString(),
          },
        ],
        city: {
          id: 1,
          name: 'London',
          coord: { lat: 51.51, lon: -0.13 },
          country: 'GB',
          population: 9000000,
          timezone: 0,
          sunrise: 1609400000,
          sunset: 1609430000,
        },
      };

      const result = getTodayForecast(forecastData);
      expect(result).toHaveLength(1);
      expect(result[0].main.temp).toBe(20);
    });

    it('returns empty array when no forecast data', () => {
      expect(getTodayForecast(undefined)).toEqual([]);
    });
  });
});

