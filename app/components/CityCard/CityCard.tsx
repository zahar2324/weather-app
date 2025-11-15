'use client';

import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { updateWeather } from '@/store/weatherSlice';
import { useLazyGetWeatherByCityQuery } from '@/store/weatherApi';
import { City } from '@/types/weather';
import { getWeatherIconUrl, formatTemperature } from '@/utils/weather';
import styles from './CityCard.module.scss';

interface CityCardProps {
  city: City;
}

export default function CityCard({ city }: CityCardProps) {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [fetchWeather, { isLoading }] = useLazyGetWeatherByCityQuery();

  const handleRefresh = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const result = await fetchWeather(city.name).unwrap();
      dispatch(updateWeather({ id: city.id, weather: result }));
    } catch (error) {
      console.error('Error updating weather:', error);
      alert('Failed to update weather. Please try again later.');
    }
  };

  const handleCardClick = () => {
    router.push(`/city/${city.id}`);
  };

  if (!city.weather) {
    return (
      <div className={styles.card} data-testid="city-card-loading">
        <div className={styles.card__loading}>Loading...</div>
      </div>
    );
  }

  const weather = city.weather;
  const iconUrl = getWeatherIconUrl(weather.weather[0].icon);

  return (
    <div 
      className={styles.card} 
      onClick={handleCardClick}
      data-testid={`city-card-${city.id}`}
    >
      <div className={styles.card__header}>
        <h2 className={styles.card__cityName}>{city.name}</h2>
        <button
          className={styles.card__refreshBtn}
          onClick={handleRefresh}
          disabled={isLoading}
          title="Refresh weather"
          data-testid={`refresh-button-${city.id}`}
        >
          {isLoading ? '⏳' : '🔄'}
        </button>
      </div>
      
      <div className={styles.card__weatherInfo}>
        <div className={styles.card__temperature}>
          <span className={styles.card__tempValue}>{formatTemperature(weather.main.temp)}</span>
          <img 
            src={iconUrl} 
            alt={weather.weather[0].description} 
            className={styles.card__icon}
          />
        </div>
        
        <div className={styles.card__details}>
          <p className={styles.card__description}>{weather.weather[0].description}</p>
          <div className={styles.card__meta}>
            <span>Feels like: {formatTemperature(weather.main.feels_like)}</span>
            <span>Humidity: {weather.main.humidity}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

