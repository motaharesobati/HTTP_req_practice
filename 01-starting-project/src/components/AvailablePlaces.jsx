import Places from './Places.jsx';
import {useState, useEffect} from "react";
import log from "eslint-plugin-react/lib/util/log.js";


export default function AvailablePlaces({ onSelectPlace }) {
 const [isFetching, setIsFetching] = useState(false);
 const [availablePlaces, setAvailablePlaces] = useState([]);

    useEffect(() => {
        async function fetchPlaces() {
            setIsFetching(true);
            console.log('Fetching places Available.jsx');
            const response = await fetch('http://localhost:5178/places');
            const resData = await response.json();
            setAvailablePlaces(resData.places);
            setIsFetching(false);
        }

        fetchPlaces();
    }, []);



    return (
    <Places
      title="Available Places"
      places={availablePlaces}
      loadingText="Fetching place data..."
      isLoading={isFetching}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />

  );
}
