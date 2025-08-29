import { createContext, useEffect, useState } from "react";

const CityContext = createContext();

const BASE_URL = "http://localhost:8000";
function CityProvider({ children }) {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCity, setCurrentCity] = useState({});

  useEffect(function () {
    async function fetchCities() {
      setIsLoading(true);
      try {
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        setCities(data);
      } catch (error) {
        alert("Error while fetching cities");
      } finally {
        setIsLoading(false);
      }
    }

    fetchCities();
  }, []);

  async function getCity(id) {
    setIsLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await res.json();
      setCurrentCity(data);
    } catch (error) {
      alert("Error while fetching cities");
    } finally {
      setIsLoading(false);
    }
  }

  async function createCity(city) {
    setIsLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        body: JSON.stringify(city),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      setCities([...cities, data]);
    } catch (error) {
      alert("Error while creating cities");
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteCity(id) {
    setIsLoading(true);
    try {
      await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE"
      });
      const filteredCity = cities.filter((e) => e.id !== id);

      setCities(filteredCity);
    } catch (error) {
      alert("Error while deleting cities");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <CityContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        setCities,
        setIsLoading,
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
