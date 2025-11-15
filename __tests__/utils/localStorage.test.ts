import {
  loadCitiesFromStorage,
  saveCitiesToStorage,
  isCityInStorage,
} from '@/utils/localStorage';
import { City } from '@/types/weather';

describe('LocalStorage Utils', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('saveCitiesToStorage', () => {
    it('saves cities to localStorage', () => {
      const cities: City[] = [
        { id: 1, name: 'London', weather: null, lastUpdated: Date.now() },
        { id: 2, name: 'Paris', weather: null, lastUpdated: Date.now() },
      ];

      saveCitiesToStorage(cities);

      const stored = localStorage.getItem('weatherCities');
      expect(stored).toBeTruthy();
      const parsed = JSON.parse(stored!);
      expect(parsed).toHaveLength(2);
      expect(parsed[0]).toEqual({ id: 1, name: 'London' });
      expect(parsed[1]).toEqual({ id: 2, name: 'Paris' });
    });

    it('only saves id and name, not weather data', () => {
      const cities: City[] = [
        {
          id: 1,
          name: 'London',
          weather: {
            coord: { lon: 0, lat: 0 },
            weather: [],
            base: '',
            main: { temp: 20, feels_like: 19, temp_min: 18, temp_max: 22, pressure: 1013, humidity: 60 },
            visibility: 10000,
            wind: { speed: 3.5, deg: 200 },
            clouds: { all: 0 },
            dt: 1609459200,
            sys: { type: 1, id: 1, country: 'GB', sunrise: 0, sunset: 0 },
            timezone: 0,
            id: 1,
            name: 'London',
            cod: 200,
          },
          lastUpdated: Date.now(),
        },
      ];

      saveCitiesToStorage(cities);

      const stored = localStorage.getItem('weatherCities');
      const parsed = JSON.parse(stored!);
      expect(parsed[0]).not.toHaveProperty('weather');
      expect(parsed[0]).not.toHaveProperty('lastUpdated');
    });
  });

  describe('loadCitiesFromStorage', () => {
    it('loads cities from localStorage', () => {
      const citiesData = [
        { id: 1, name: 'London' },
        { id: 2, name: 'Paris' },
      ];
      localStorage.setItem('weatherCities', JSON.stringify(citiesData));

      const result = loadCitiesFromStorage();

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({ id: 1, name: 'London', weather: null });
      expect(result[1]).toEqual({ id: 2, name: 'Paris', weather: null });
    });

    it('returns empty array when localStorage is empty', () => {
      const result = loadCitiesFromStorage();
      expect(result).toEqual([]);
    });

    it('returns empty array on invalid JSON', () => {
      localStorage.setItem('weatherCities', 'invalid json');
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const result = loadCitiesFromStorage();

      expect(result).toEqual([]);
      consoleSpy.mockRestore();
    });
  });

  describe('isCityInStorage', () => {
    it('returns true when city exists in storage', () => {
      const citiesData = [{ id: 1, name: 'London' }];
      localStorage.setItem('weatherCities', JSON.stringify(citiesData));

      expect(isCityInStorage(1)).toBe(true);
    });

    it('returns false when city does not exist', () => {
      const citiesData = [{ id: 1, name: 'London' }];
      localStorage.setItem('weatherCities', JSON.stringify(citiesData));

      expect(isCityInStorage(2)).toBe(false);
    });

    it('returns false when storage is empty', () => {
      expect(isCityInStorage(1)).toBe(false);
    });
  });
});

