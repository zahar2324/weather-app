import { City } from '@/types/weather';

const STORAGE_KEY = 'weatherCities';

export const loadCitiesFromStorage = (): City[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const cities = JSON.parse(stored);
      return cities.map((city: City) => ({
        ...city,
        weather: null,
      }));
    }
  } catch (error) {
    console.error('Error loading from LocalStorage:', error);
  }
  return [];
};

export const saveCitiesToStorage = (cities: City[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const citiesToSave = cities.map(({ id, name }) => ({ id, name }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(citiesToSave));
  } catch (error) {
    console.error('Error saving to LocalStorage:', error);
  }
};

export const isCityInStorage = (cityId: number): boolean => {
  if (typeof window === 'undefined') return false;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const cities = JSON.parse(stored);
      return cities.some((c: { id: number }) => c.id === cityId);
    }
  } catch (error) {
    console.error('Error checking city in LocalStorage:', error);
  }
  return false;
};

