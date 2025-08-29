import { useEffect, useState } from "react";

import styles from "./Form.module.css";
import ButtonBack from "../button/ButtonBack";
import { useNavigate } from "react-router-dom";
import { useUrlPosition } from "../../hooks/useUrlPosition";
import Spinner from "../spinner/Spinner";
import Message from "../message/Message";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import useCity from "../../context/useCity";

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}
const BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";
function Form() {
  const navigate = useNavigate();
  const [lat, lng] = useUrlPosition();
  const { createCity, isLoading } = useCity();
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const [isLoadingGeocoding, setIsLoadingGeocoding] = useState(false);
  const [emoji, setEmoji] = useState("");
  const [error, setError] = useState("");

  const handleNavigate = (e) => {
    e.preventDefault();
    navigate(-1);
  };

  async function handleSubmitForm (e) {
    e.preventDefault();

    if (!cityName || !date) return;

    const newCity = {
      cityName,
      country,
      emoji,
      date,
      notes,
      position: { lat, lng },
    };
    await createCity(newCity);

     navigate("/app/cities")
  }
  useEffect(
    function () {
      async function fetchCityData() {
        try {
          setIsLoadingGeocoding(true);
          const res = await fetch(
            `${BASE_URL}?latitude=${lat}&longitude=${lng}`
          );
          const data = await res.json();
          setCityName(data.cityName || data.locality || "");
          setCountry(data.countryName);
          setEmoji(convertToEmoji(data.countryCode));
        } catch (err) {
          setError(err);
        } finally {
          setIsLoadingGeocoding(false);
        }
      }

      fetchCityData();
    },
    [lat, lng]
  );
  if (isLoadingGeocoding) return <Spinner />;

  if (error) return <Message message={error} />;
  if (!lat && !lng) {
    return <Message message="Start by clicking anywhere on the map" />;
  }
  return (
    <>
      <form
        className={`${styles.form} ${isLoading ? styles["form-loading"] : ""}`}
      >
        <div className={styles.row}>
          <label htmlFor="cityName">City name</label>
          <input
            id="cityName"
            onChange={(e) => setCityName(e.target.value)}
            value={cityName}
          />
          <span className={styles.flag}>{emoji}</span>
        </div>

        <div className={styles.row}>
          <label htmlFor="date">When did you go to {cityName}?</label>
          <DatePicker
            id="date"
            onChange={(date) => setDate(date)}
            selected={date}
            dateFormat={"dd/MM/yyyy"}
          />
        </div>

        <div className={styles.row}>
          <label htmlFor="notes">Notes about your trip to {cityName}</label>
          <textarea
            id="notes"
            onChange={(e) => setNotes(e.target.value)}
            value={notes}
          />
        </div>

        <div className={`${styles.buttons} ${isLoading ? styles['.form-loading'] :'' }`}>
          <ButtonBack type="primary" onClick={(e) => handleSubmitForm(e)}>
            Add
          </ButtonBack>
          <ButtonBack type="back" onClick={(e) => handleNavigate(e)}>
            &larr; Back
          </ButtonBack>
        </div>
      </form>
    </>
  );
}

export default Form;
