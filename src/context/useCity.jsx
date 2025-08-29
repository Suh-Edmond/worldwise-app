import { useContext } from "react";
import { CityContext } from "./CityContext";

export default function useCity() {
    return useContext(CityContext);    
}
