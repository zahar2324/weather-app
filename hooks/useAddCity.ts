import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { addCity } from '@/store/weatherSlice';
import { useLazyGetWeatherByCityQuery } from '@/store/weatherApi';
import { isCityInStorage } from '@/utils/localStorage';
import { City } from '@/types/weather';

interface UseAddCityReturn {
  cityName: string;
  setCityName: (name: string) => void;
  isLoading: boolean;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

export const useAddCity = (): UseAddCityReturn => {
  const [cityName, setCityName] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [fetchWeather, { isLoading }] = useLazyGetWeatherByCityQuery();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cityName.trim()) {
      alert('Please enter a city name');
      return;
    }

    try {
      const trimmedCity = cityName.trim();
      const result = await fetchWeather(trimmedCity);
      
      if ('error' in result) {
        const error = result.error as any;
        if (error?.status === 401) {
          alert('Invalid API key. Please check your OpenWeatherMap API key configuration.');
        } else if (error?.status === 404) {
          alert('City not found. Please check the city name.');
        } else {
          alert('Failed to add city. Please try again later.');
        }
        return;
      }

      if (!result.data) {
        alert('Failed to add city. Please try again later.');
        return;
      }

      const weatherData = result.data;
      
      if (isCityInStorage(weatherData.id)) {
        alert('This city is already in the list');
        setCityName('');
        return;
      }

      const newCity: City = {
        id: weatherData.id,
        name: weatherData.name,
        weather: weatherData,
        lastUpdated: Date.now(),
      };

      dispatch(addCity(newCity));
      setCityName('');
    } catch (error: any) {
      console.error('Error adding city:', error);
      
      const errorStatus = error?.status || error?.data?.cod;
      if (errorStatus === 401 || errorStatus === '401') {
        alert('Invalid API key. Please check your OpenWeatherMap API key configuration.');
      } else if (errorStatus === 404 || errorStatus === '404') {
        alert('City not found. Please check the city name.');
      } else {
        alert('Failed to add city. Please try again later.');
      }
    }
  };

  return {
    cityName,
    setCityName,
    isLoading,
    handleSubmit,
  };
};

