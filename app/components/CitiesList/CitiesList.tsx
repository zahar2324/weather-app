'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import CityCard from '../CityCard/CityCard';
import AddCityForm from '../AddCityForm/AddCityForm';
import styles from './CitiesList.module.scss';

export default function CitiesList() {
  const cities = useSelector((state: RootState) => state.weather.cities);

  return (
    <div className={styles.container} data-testid="cities-list">
      <h1 className={styles.container__title}>Weather in Cities</h1>
      
      <AddCityForm />

      {cities.length === 0 ? (
        <div className={styles.container__empty} data-testid="empty-state">
          <p>City list is empty</p>
          <p className={styles.container__hint}>Add a city to see the weather</p>
        </div>
      ) : (
        <div className={styles.container__grid} data-testid="cities-grid">
          {cities.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
      )}
    </div>
  );
}

