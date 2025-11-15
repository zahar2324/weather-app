import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store';
import { updateWeather, setCitiesFromStorage, loadCitiesFromStorage } from '@/store/weatherSlice';
import { useLazyGetWeatherByCityQuery } from '@/store/weatherApi';

export const useWeatherHydration = () => {
  const dispatch = useDispatch<AppDispatch>();
  const cities = useSelector((state: RootState) => state.weather.cities);
  const [fetchWeather] = useLazyGetWeatherByCityQuery();
  const hasLoadedRef = useRef(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && !isHydrated) {
      const storedCities = loadCitiesFromStorage();
      if (storedCities.length > 0) {
        dispatch(setCitiesFromStorage(storedCities));
      }
      setIsHydrated(true);
    }
  }, [dispatch, isHydrated]);

  useEffect(() => {
    if (isHydrated && cities.length > 0 && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      cities.forEach((city) => {
        if (!city.weather) {
          fetchWeather(city.name)
            .then((result) => {
              if ('data' in result && result.data) {
                dispatch(updateWeather({ id: city.id, weather: result.data }));
              }
            })
            .catch((error) => {
              console.error(`Error updating weather for ${city.name}:`, error);
            });
        }
      });
    }
  }, [isHydrated, cities, dispatch, fetchWeather]);

  return { isHydrated };
};

