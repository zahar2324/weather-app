import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import CitiesList from '@/app/components/CitiesList/CitiesList';
import weatherReducer from '@/store/weatherSlice';
import { City } from '@/types/weather';

jest.mock('@/store/weatherApi', () => ({
  weatherApi: {
    reducerPath: 'weatherApi',
    reducer: (state = {}) => state,
    middleware: () => (next: any) => (action: any) => next(action),
  },
}));

const createMockStore = (initialState = { cities: [] }) => {
  const { weatherApi } = require('@/store/weatherApi');
  return configureStore({
    reducer: {
      weather: weatherReducer,
      [weatherApi.reducerPath]: weatherApi.reducer,
    },
    preloadedState: {
      weather: initialState,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(weatherApi.middleware),
  });
};

jest.mock('@/app/components/CityCard/CityCard', () => {
  return function MockCityCard({ city }: { city: City }) {
    return <div data-testid={`city-card-${city.id}`}>{city.name}</div>;
  };
});

jest.mock('@/app/components/AddCityForm/AddCityForm', () => {
  return function MockAddCityForm() {
    return <div data-testid="add-city-form">Add City Form</div>;
  };
});

describe('CitiesList', () => {
  it('renders title', () => {
    const store = createMockStore();

    render(
      <Provider store={store}>
        <CitiesList />
      </Provider>
    );

    expect(screen.getByText('Weather in Cities')).toBeInTheDocument();
  });

  it('renders AddCityForm', () => {
    const store = createMockStore();

    render(
      <Provider store={store}>
        <CitiesList />
      </Provider>
    );

    expect(screen.getByTestId('add-city-form')).toBeInTheDocument();
  });

  it('shows empty state when no cities', () => {
    const store = createMockStore();

    render(
      <Provider store={store}>
        <CitiesList />
      </Provider>
    );

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    expect(screen.getByText('City list is empty')).toBeInTheDocument();
    expect(screen.getByText('Add a city to see the weather')).toBeInTheDocument();
  });

  it('renders cities grid when cities exist', () => {
    const mockCities: City[] = [
      {
        id: 1,
        name: 'London',
        weather: null,
        lastUpdated: Date.now(),
      },
      {
        id: 2,
        name: 'Paris',
        weather: null,
        lastUpdated: Date.now(),
      },
    ];

    const store = createMockStore({ cities: mockCities });

    render(
      <Provider store={store}>
        <CitiesList />
      </Provider>
    );

    expect(screen.getByTestId('cities-grid')).toBeInTheDocument();
    expect(screen.getByTestId('city-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('city-card-2')).toBeInTheDocument();
    expect(screen.queryByTestId('empty-state')).not.toBeInTheDocument();
  });
});

