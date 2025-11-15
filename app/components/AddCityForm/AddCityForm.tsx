'use client';

import { useAddCity } from '@/hooks/useAddCity';
import { useApiTest } from '@/hooks/useApiTest';
import styles from './AddCityForm.module.scss';

export default function AddCityForm() {
  const { cityName, setCityName, isLoading, handleSubmit } = useAddCity();
  useApiTest();

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        placeholder="Enter city name..."
        className={styles.form__input}
        disabled={isLoading}
        data-testid="city-input"
      />
      <button
        type="submit"
        className={styles.form__button}
        disabled={isLoading}
        data-testid="add-city-button"
      >
        {isLoading ? 'Adding...' : 'Add City'}
      </button>
    </form>
  );
}

