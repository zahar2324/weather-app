import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { WeatherData, ForecastData } from '@/types/weather';

const API_KEY = '22211be8cee37050ce793ae41f2f7def';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherApi = createApi({
  reducerPath: 'weatherApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  endpoints: (builder) => ({
    getWeatherByCity: builder.query<WeatherData, string>({
      query: (cityName) => {
        const encodedCityName = encodeURIComponent(cityName);
        return `/weather?q=${encodedCityName}&appid=${API_KEY}&units=metric&lang=en`;
      },
    }),
    getHourlyForecast: builder.query<ForecastData, { lat: number; lon: number }>({
      query: ({ lat, lon }) => `/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=en`,
    }),
  }),
});

export const { useGetWeatherByCityQuery, useGetHourlyForecastQuery, useLazyGetWeatherByCityQuery } = weatherApi;

