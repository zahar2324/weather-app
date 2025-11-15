import { ForecastData, HourlyForecast, WeatherData } from '@/types/weather';

export const getWeatherIconUrl = (iconCode: string, size: '2x' | '4x' = '2x'): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};

export const getTodayForecast = (forecastData: ForecastData | undefined): HourlyForecast[] => {
  if (!forecastData?.list) return [];
  
  const today = new Date();
  return forecastData.list.filter((item) => {
    const itemDate = new Date(item.dt * 1000);
    return itemDate.toDateString() === today.toDateString();
  });
};

export const calculateTempRange = (
  temperatures: number[],
  currentTemp: number
): { min: number; max: number; range: number } => {
  const minTemp = Math.min(...temperatures, currentTemp);
  const maxTemp = Math.max(...temperatures, currentTemp);
  const range = maxTemp - minTemp || 1;
  
  return { min: minTemp, max: maxTemp, range };
};

export const formatTemperature = (temp: number): string => {
  return `${Math.round(temp)}°`;
};

export const formatVisibility = (visibility: number): string => {
  return `${(visibility / 1000).toFixed(1)} km`;
};

export const formatWindSpeed = (speed: number): string => {
  return `${speed} m/s`;
};

