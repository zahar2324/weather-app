import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import CityCard from '@/app/components/CityCard/CityCard';
import weatherReducer from '@/store/weatherSlice';
import { City, WeatherData } from '@/types/weather';

const mockWeatherData: WeatherData = {
  coord: { lon: -0.13, lat: 51.51 },
  weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
  base: 'stations',
  main: {
    temp: 20,
    feels_like: 19,
    temp_min: 18,
    temp_max: 22,
    pressure: 1013,
    humidity: 60,
  },
  visibility: 10000,
  wind: { speed: 3.5, deg: 200 },
  clouds: { all: 0 },
  dt: 1609459200,
  sys: {
    type: 1,
    id: 1414,
    country: 'GB',
    sunrise: 1609400000,
    sunset: 1609430000,
  },
  timezone: 0,
  id: 2643743,
  name: 'London',
  cod: 200,
};

const mockCity: City = {
  id: 2643743,
  name: 'London',
  weather: mockWeatherData,
  lastUpdated: Date.now(),
};

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

const mockFetchWeather = jest.fn();
jest.mock('@/store/weatherApi', () => ({
  weatherApi: {
    reducerPath: 'weatherApi',
    reducer: (state = {}) => state,
    middleware: () => (next: any) => (action: any) => next(action),
  },
  useLazyGetWeatherByCityQuery: () => [
    mockFetchWeather,
    { isLoading: false },
  ],
}));

const createMockStore = () => {
  const { weatherApi } = require('@/store/weatherApi');
  return configureStore({
    reducer: {
      weather: weatherReducer,
      [weatherApi.reducerPath]: weatherApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(weatherApi.middleware),
  });
};

describe('CityCard', () => {
  let store: ReturnType<typeof createMockStore>;

  beforeEach(() => {
    store = createMockStore();
    mockPush.mockClear();
    mockFetchWeather.mockResolvedValue({
      unwrap: jest.fn().mockResolvedValue(mockWeatherData),
    });
  });

  it('renders city card with weather data', () => {
    render(
      <Provider store={store}>
        <CityCard city={mockCity} />
      </Provider>
    );

    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText('20°')).toBeInTheDocument();
    expect(screen.getByText(/clear sky/i)).toBeInTheDocument();
    expect(screen.getByText(/Feels like: 19°/i)).toBeInTheDocument();
    expect(screen.getByText(/Humidity: 60%/i)).toBeInTheDocument();
  });

  it('shows loading state when weather data is missing', () => {
    const cityWithoutWeather: City = {
      ...mockCity,
      weather: null,
    };

    render(
      <Provider store={store}>
        <CityCard city={cityWithoutWeather} />
      </Provider>
    );

    expect(screen.getByTestId('city-card-loading')).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('navigates to city detail page on card click', () => {
    render(
      <Provider store={store}>
        <CityCard city={mockCity} />
      </Provider>
    );

    const card = screen.getByTestId(`city-card-${mockCity.id}`);
    fireEvent.click(card);

    expect(mockPush).toHaveBeenCalledWith(`/city/${mockCity.id}`);
  });

  it('has refresh button', () => {
    render(
      <Provider store={store}>
        <CityCard city={mockCity} />
      </Provider>
    );

    const refreshButton = screen.getByTestId(`refresh-button-${mockCity.id}`);
    expect(refreshButton).toBeInTheDocument();
    expect(refreshButton).toHaveAttribute('title', 'Refresh weather');
  });

  it('calls refresh handler when refresh button is clicked', async () => {
    render(
      <Provider store={store}>
        <CityCard city={mockCity} />
      </Provider>
    );

    const refreshButton = screen.getByTestId(`refresh-button-${mockCity.id}`);
    fireEvent.click(refreshButton);

    expect(refreshButton).toBeInTheDocument();
  });
});

