'use client';

import { useWeatherHydration } from '@/hooks/useWeather';
import CitiesList from './components/CitiesList';

export default function Home() {
  useWeatherHydration();

  return <CitiesList />;
}
