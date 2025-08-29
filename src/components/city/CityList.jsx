import Spinner from "../spinner/Spinner";
import CityItem from "./CityItem";
import styles from "./CityList.module.css";
import Message from "../message/Message";
import useCity from "../../context/useCity";
 
const CityList = () => {
  const { cities, isLoading } = useCity()
  const emptyCityMsg =
    "No Cities available! Please click on the mark to add your first city";
  if (isLoading) return <Spinner />;

  if (!cities.length) return <Message message={emptyCityMsg} />;
  return (
    <div>
      <ul className={styles.cityList}>
        {cities.map((city) => (
          <CityItem key={city.id} city={city}></CityItem>
        ))}
      </ul>
    </div>
  );
};

export default CityList;
