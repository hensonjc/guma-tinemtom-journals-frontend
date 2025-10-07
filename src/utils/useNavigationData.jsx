import { useNavigate, useLocation } from "react-router";
import { useState, useEffect } from "react";

function useNavigationData() {

    const [locationState, setLocationState] = useState(null);

    const navigator = useNavigate();
    const location = useLocation();

    useEffect(() => {

        if (location?.state) {
            setLocationState(location?.state);
        } else {
            setLocationState("");
        }

    }, [location.state])

    function navigate(loc, data, options) {

        return navigator(loc, { state: data, ...options });

    }

    return [navigate, locationState]

}

export default useNavigationData;