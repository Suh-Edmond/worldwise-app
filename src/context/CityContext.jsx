import { createContext, useEffect, useReducer } from "react";

const CityContext = createContext();

const BASE_URL = "http://localhost:8000";

const initialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: "",
};
function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return {
        ...state,
        isLoading: action.payload,
      };
    case "cities/loaded":
      return {
        ...state,
        isLoading: false,
        cities: action.payload,
      };
    case "cities/created":
      return {
        ...state,
        cities: action.payload,
      };
    case "cities/fetch-single":
      return {
        ...state,
        currentCity: action.payload,
      };
    case "cities/deleted":
      return {
        ...state,
        cities: action.payload,
      };
    case "rejected":
      return {
        ...state,
        error: action.payload,
      };
    default:
      return "Invalid action ";
  }
}

function CityProvider({ children }) {
  const [{ cities, isLoading, currentCity }, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(function () {
    async function fetchCities() {
      dispatch({ type: "loading", payload: true });
      try {
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        dispatch({ type: "cities/loaded", payload: data });
      } catch (error) {
        dispatch({ type: "rejected", payload: "Error while fetching cities" });
      } finally {
        dispatch({ type: "loading", payload: false });
      }
    }

    fetchCities();
  }, []);

  async function getCity(id) {
    dispatch({ type: "loading", payload: true });
    try {
      const res = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await res.json();
      dispatch({ type: "cities/fetch-single", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: "Error while fetching city" });
    } finally {
      dispatch({ type: "loading", payload: false });
    }
  }

  async function createCity(city) {
    dispatch({ type: "loading", payload: true });
    try {
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        body: JSON.stringify(city),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      const cityList = [...cities, data];
      dispatch({ type: "cities/created", payload: cityList });
      
      dispatch({ type: "cities/fetch-single", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: "Error while creating city" });
    } finally {
      dispatch({ type: "loading", payload: false });
    }
  }

  async function deleteCity(id) {
    dispatch({ type: "loading", payload: true });
    try {
      await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });
      const filteredCity = cities.filter((e) => e.id !== id);
      dispatch({ type: "cities/created", payload: filteredCity });
    } catch (error) {
      dispatch({ type: "rejected", payload: "Error while deleting city" });
    } finally {
      dispatch({ type: "loading", payload: false });
    }
  }

  return (
    <CityContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        getCity,
        deleteCity,
        createCity,
      }}
    >
      {children}
    </CityContext.Provider>
  );
}
export { CityProvider, CityContext };
