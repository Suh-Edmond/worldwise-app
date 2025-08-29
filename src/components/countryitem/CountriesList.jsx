import Message from "../message/Message";
import Spinner from "../spinner/Spinner";
import styles from "./CountryList.module.css";
import CountryItem from "./CountryItem";
import useCity from "../../context/useCity";
 
const CountryList = () => {
  const { cities, isLoading } = useCity()
  const emptyCountriesListMsg =
    "Ooops! No countries are found, please click on the map to add a country";
  if (isLoading) return <Spinner />;

  const countries = cities.reduce((arr, city) => {
    if (!arr.map((e) => e.country).includes(city.country)) {
      return [...arr, { country: city.country, emoji: city.emoji }];
    } else {
      return arr;
    }
  }, []);

  if (!countries.length) return <Message message={emptyCountriesListMsg} />;
  return (
    <div>
      <ul className={styles.countryList}>
        {countries.map((e) => (
          <CountryItem key={e.country} country={e}></CountryItem>
        ))}
      </ul>
    </div>
  );
};

export default CountryList;
