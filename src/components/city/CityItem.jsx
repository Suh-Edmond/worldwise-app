import { Link } from "react-router-dom";
import styles from "./CityItem.module.css";
import useCity from "../../context/useCity";
const formatDate = (date) => {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
};
const CityItem = ({ city }) => {
  const { currentCity, deleteCity } = useCity();
  const { cityName, emoji, date, id, position } = city;
  const handleDeleteCity = (e, id) => {
    e.preventDefault();
    deleteCity(id);
  };
  return (
    <div>
      <li>
        <Link
          to={`${id}?lat=${position.lat}&lng=${position.lng}`}
          className={`${styles.cityItem} ${
            currentCity.id === id ? styles["cityItem--active"] : ""
          }`}
        >
          <span className={styles.emoji}>{emoji}</span>
          <h3 className={styles.name}>{cityName}</h3>
          <time className={styles.date}>{formatDate(date)}</time>

          <button
            className={styles.deleteBtn}
            onClick={(e) => handleDeleteCity(e, id)}
          >
            &times;
          </button>
        </Link>
      </li>
    </div>
  );
};

export default CityItem;
