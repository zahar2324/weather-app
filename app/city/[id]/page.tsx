'use client';

import { useParams, useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { removeCity, updateWeather } from '@/store/weatherSlice';
import { useGetHourlyForecastQuery, useLazyGetWeatherByCityQuery } from '@/store/weatherApi';
import { useEffect } from 'react';
import { getWeatherIconUrl, getTodayForecast, calculateTempRange, formatTemperature, formatVisibility, formatWindSpeed } from '@/utils/weather';
import styles from './page.module.scss';

export default function CityDetailPage() {
  const params = useParams();
  const router = useRouter();
  const cityId = Number(params.id);
  
  const dispatch = useDispatch<AppDispatch>();
  const cities = useSelector((state: RootState) => state.weather.cities);
  const city = cities.find(c => c.id === cityId);
  
  const [fetchWeather, { isLoading: isRefreshing }] = useLazyGetWeatherByCityQuery();
  
  const { data: forecastData, isLoading: isForecastLoading } = useGetHourlyForecastQuery(
    { lat: city?.weather?.coord.lat || 0, lon: city?.weather?.coord.lon || 0 },
    { skip: !city?.weather || !city?.weather?.coord?.lat || !city?.weather?.coord?.lon }
  );

  useEffect(() => {
    if (city && !city.weather) {
      fetchWeather(city.name).then((result) => {
        if ('data' in result && result.data) {
          dispatch(updateWeather({ id: city.id, weather: result.data }));
        }
      });
    }
  }, [city, fetchWeather, dispatch]);

  if (!city) {
    return (
      <div className={styles.container}>
        <div className={styles.container__error}>City not found</div>
        <button onClick={() => router.push('/')} className={styles.container__backBtn}>
          Back to list
        </button>
      </div>
    );
  }

  const handleRefresh = async () => {
    try {
      const result = await fetchWeather(city.name).unwrap();
      dispatch(updateWeather({ id: city.id, weather: result }));
    } catch (error) {
      console.error('Error updating weather:', error);
      alert('Failed to update weather. Please try again later.');
    }
  };

  const handleDelete = () => {
    if (confirm(`Delete ${city.name} from the list?`)) {
      dispatch(removeCity(city.id));
      router.push('/');
    }
  };

  if (!city.weather) {
    return (
      <div className={styles.container}>
        <div className={styles.container__loading}>Loading...</div>
      </div>
    );
  }

  const weather = city.weather;
  const iconUrl = getWeatherIconUrl(weather.weather[0].icon);
  const todayForecast = getTodayForecast(forecastData);
  const { min: minTemp, max: maxTemp, range: tempRange } = calculateTempRange(
    todayForecast.map(item => item.main.temp),
    weather.main.temp
  );

  return (
    <div className={styles.container}>
      <button onClick={() => router.push('/')} className={styles.container__backBtn}>
        ← Back to list
      </button>

      <div className={styles.container__header}>
        <div>
          <h1 className={styles.container__cityName}>{city.name}</h1>
          <p className={styles.container__country}>{weather.sys.country}</p>
        </div>
        <div className={styles.container__actions}>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className={styles.container__refreshBtn}
          >
            {isRefreshing ? 'Refreshing...' : '🔄 Refresh'}
          </button>
          <button onClick={handleDelete} className={styles.container__deleteBtn}>
            🗑️ Delete
          </button>
        </div>
      </div>

      <div className={styles.container__mainInfo}>
        <div className={styles.container__temperatureSection}>
          <div className={styles.container__tempMain}>
            <img src={iconUrl} alt={weather.weather[0].description} className={styles.container__mainIcon} />
            <div>
              <span className={styles.container__tempValue}>{formatTemperature(weather.main.temp)}</span>
              <p className={styles.container__description}>{weather.weather[0].description}</p>
            </div>
          </div>
          <div className={styles.container__tempDetails}>
            <div className={styles.container__tempItem}>
              <span className={styles.container__label}>Feels like</span>
              <span className={styles.container__value}>{formatTemperature(weather.main.feels_like)}</span>
            </div>
            <div className={styles.container__tempItem}>
              <span className={styles.container__label}>Min / Max</span>
              <span className={styles.container__value}>
                {formatTemperature(weather.main.temp_min)} / {formatTemperature(weather.main.temp_max)}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.container__detailsGrid}>
          <div className={styles.container__detailCard}>
            <span className={styles.container__detailLabel}>Humidity</span>
            <span className={styles.container__detailValue}>{weather.main.humidity}%</span>
          </div>
          <div className={styles.container__detailCard}>
            <span className={styles.container__detailLabel}>Pressure</span>
            <span className={styles.container__detailValue}>{weather.main.pressure} hPa</span>
          </div>
          <div className={styles.container__detailCard}>
            <span className={styles.container__detailLabel}>Wind</span>
            <span className={styles.container__detailValue}>{formatWindSpeed(weather.wind.speed)}</span>
          </div>
          <div className={styles.container__detailCard}>
            <span className={styles.container__detailLabel}>Visibility</span>
            <span className={styles.container__detailValue}>{formatVisibility(weather.visibility)}</span>
          </div>
        </div>
      </div>

      {todayForecast.length > 0 && (
        <div className={styles.container__forecastSection}>
          <h2 className={styles.container__forecastTitle}>Hourly forecast for today</h2>
          <div className={styles.container__chart}>
            {todayForecast.map((item, index) => {
              const normalizedTemp = ((item.main.temp - minTemp) / tempRange) * 100;
              const time = new Date(item.dt * 1000);
              const hours = time.getHours();
              
              return (
                <div key={item.dt} className={styles.container__chartItem}>
                  <div className={styles.container__chartBar}>
                    <div
                      className={styles.container__chartFill}
                      style={{ height: `${normalizedTemp}%` }}
                    />
                  </div>
                  <div className={styles.container__chartLabel}>
                    <span className={styles.container__chartTime}>{hours}:00</span>
                    <span className={styles.container__chartTemp}>{formatTemperature(item.main.temp)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {isForecastLoading && (
        <div className={styles.container__loading}>Loading forecast...</div>
      )}
    </div>
  );
}

