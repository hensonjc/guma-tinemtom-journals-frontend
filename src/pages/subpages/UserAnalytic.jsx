import { Grid, Typography, Card, CardContent, ButtonGroup, Button } from '@mui/material';

import { useParams } from 'react-router';

import useNavigationData from "../../utils/useNavigationData";
import { Analytic } from './QuickAnalytics';
import InteractiveMap from '../../components/InteractiveMap';

import useSWR from 'swr';

import constants from '../../utils/constants';
import { useState } from 'react';

function UserAnalytic() {

    const params = useParams();

    const [navigate, _] = useNavigationData();
    const [locations, setLocations] = useState([]);

    const fetcher = async () => {

        setLocations([]);

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/count/user/${params.id}`, { credentials: "include" });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        const locationArr = [];

        data?.entitiesWithUserAsCollaborator?.forEach((entity) => {

            const loc = entity?.location?.coordinates;
            const longitude = loc?.[0];
            const latitude = loc?.[1];
            if (loc && latitude && longitude) {
                locationArr.push({
                    id: entity._id,
                    name: entity.name || 'Unknown Entity',
                    coordinates: [latitude, longitude] // Convert to [lat, lng] for Leaflet
                });
            }

        });

        setLocations(locationArr);
        return data;

    }

    const { data, isLoading, error } = useSWR(`/v1/data/count/user/${params.id}`, fetcher);

    // Create coordinate arrays for map display (following OutreachOrchestrated.jsx pattern)
    const coordinatesOnly = locations.map(location => location.coordinates);
    const markedLocations = locations.map(location => ({
        position: location.coordinates,
        popupText: `${location.name} (ID: ${location.id})`
    }));

    // Set map center to first location or default to Guam
    const mapCenter = locations.length > 0 ? locations[0].coordinates : [13.444304, 144.7875];

    console.log(data);
    console.log('Locations:', locations);
    console.log('Coordinates Only:', coordinatesOnly);
    console.log('Marked Locations:', markedLocations);

    if (isLoading) {
        return (
            <Grid container sx={{ marginBottom: "1rem", padding: "2rem" }} direction="row" columns={3} spacing={2}>
                <Typography variant="h6">
                    Loading user analytics data...
                </Typography>
             </Grid>
         );
    }

    if (error) {
        return (
            <Grid container sx={{ marginBottom: "1rem", padding: "2rem" }} direction="row" columns={3} spacing={2}>
                <Typography variant="h6" color="error">
                    Failed to load user analytics data. Please try again later.
                </Typography>
            </Grid>
        );
    }

        return (
            <Grid container sx={{ marginBottom: "1rem" }} direction="row" columns={3} spacing={2}>
                <Grid container sx={{ width: "100%" }}>
                    <Typography variant="h5" sx={{ marginBottom: "1rem", maxWidth: "100%", whiteSpace: "pre-wrap", overflowWrap: "break-word" }}>
                       User Analytics for Account ID: {params.id}
                    </Typography>
                </Grid>
                <Grid container sx={{ width: "100%" }} direction="row" columns={3} spacing={2}>
                    <Grid item lg={4} md={6} sm={12} xs={12}>
                        {data && <Analytic title="Count of Appointments" statistic={data?.countOfAppointments} />}
                    </Grid>
                    <Grid item lg={4} md={6} sm={12} xs={12}>
                        {data && <Analytic title="Count of Outreaches" statistic={data?.countOfOutreaches} />}
                    </Grid>
                </Grid>
                <Grid container sx={{ width: "100%", marginTop: "2rem" }}>
                    <Typography variant="h6" sx={{ marginBottom: "1rem", width: "100%" }}>
                        Entity Locations Map
                    </Typography>
                    <Typography variant="body2" sx={{ marginBottom: "1rem", width: "100%" }}>
                        Found {locations.length} locations to display
                    </Typography>
                    {
                        locations.length > 0 ? 
                            <div style={{ width: '100%', height: '400px' }}>
                                <InteractiveMap 
                                    center={mapCenter} 
                                    coordinates={coordinatesOnly} 
                                    markers={markedLocations}
                                    directions={false} 
                                    showGoogleMapsButton={false}
                                />
                            </div>
                        : locations.length === 0 && !isLoading ? 
                            <Typography variant="body1" sx={{ padding: "2rem", textAlign: "center", width: "100%" }}>
                                No location data available for this user's entities.
                            </Typography>
                        : isLoading ?
                            <Typography variant="body1" sx={{ padding: "2rem", textAlign: "center", width: "100%" }}>
                                Loading map data...
                            </Typography>
                        : null
                    }
                </Grid>
            </Grid>
        );
    
};

export default UserAnalytic;