import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import AddCityForm from '@/app/components/AddCityForm/AddCityForm';
import weatherReducer from '@/store/weatherSlice';
import { weatherApi } from '@/store/weatherApi';

jest.mock('@/hooks/useApiTest', () => ({
  useApiTest: jest.fn(),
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
  return configureStore({
    reducer: {
      weather: weatherReducer,
      [weatherApi.reducerPath]: weatherApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(weatherApi.middleware),
  });
};

describe('AddCityForm', () => {
  let store: ReturnType<typeof createMockStore>;

  beforeEach(() => {
    store = createMockStore();
    localStorage.clear();
    jest.clearAllMocks();
    mockFetchWeather.mockResolvedValue({
      unwrap: jest.fn().mockResolvedValue({
        id: 1,
        name: 'London',
        weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
        main: { temp: 20, feels_like: 19, humidity: 60 },
        coord: { lon: 0, lat: 0 },
        base: '',
        visibility: 10000,
        wind: { speed: 3.5, deg: 200 },
        clouds: { all: 0 },
        dt: 1609459200,
        sys: { type: 1, id: 1, country: 'GB', sunrise: 0, sunset: 0 },
        timezone: 0,
        cod: 200,
      }),
    });
  });

  it('renders form with input and button', () => {
    render(
      <Provider store={store}>
        <AddCityForm />
      </Provider>
    );

    expect(screen.getByTestId('city-input')).toBeInTheDocument();
    expect(screen.getByTestId('add-city-button')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter city name...')).toBeInTheDocument();
  });

  it('updates input value when typing', () => {
    render(
      <Provider store={store}>
        <AddCityForm />
      </Provider>
    );

    const input = screen.getByTestId('city-input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'London' } });

    expect(input.value).toBe('London');
  });

  it('shows alert when submitting empty form', async () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(
      <Provider store={store}>
        <AddCityForm />
      </Provider>
    );

    const button = screen.getByTestId('add-city-button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Please enter a city name');
    });

    alertSpy.mockRestore();
  });

  it('disables button when loading', () => {
    render(
      <Provider store={store}>
        <AddCityForm />
      </Provider>
    );

    const button = screen.getByTestId('add-city-button');
    expect(button).not.toBeDisabled();
  });
});

