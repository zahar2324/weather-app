import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { City, WeatherState, WeatherData } from "@/types/weather";
import { saveCitiesToStorage } from "@/utils/localStorage";

const initialState: WeatherState = {
  cities: [],
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    addCity: (state, action: PayloadAction<City>) => {
      const exists = state.cities.some(city => city.id === action.payload.id);
      if (!exists) {
        state.cities.push(action.payload);
        saveCitiesToStorage(state.cities);
      }
    },

    removeCity: (state, action: PayloadAction<number>) => {
      state.cities = state.cities.filter((city) => city.id !== action.payload);
      saveCitiesToStorage(state.cities);
    },

    updateWeather: (state, action: PayloadAction<{ id: number; weather: WeatherData }>) => {
      const city = state.cities.find((c) => c.id === action.payload.id);
      if (city) {
        city.weather = action.payload.weather;
        city.lastUpdated = Date.now();
      }
    },

    setCitiesFromStorage: (state, action: PayloadAction<City[]>) => {
      state.cities = action.payload;
    },
  },
});

export const { addCity, removeCity, updateWeather, setCitiesFromStorage } =
  weatherSlice.actions;

export { loadCitiesFromStorage } from "@/utils/localStorage";

export default weatherSlice.reducer;
