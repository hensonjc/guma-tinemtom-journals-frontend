import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import "leaflet/dist/leaflet.css"
import L from 'leaflet';
import "leaflet-routing-machine"
import { createControlComponent } from '@react-leaflet/core';
import { useEffect, useState } from 'react';
import { Grid, Button } from '@mui/material';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

import constants from '../utils/constants';

function InteractiveMap({ center=[13.444304, 144.7875], directions=true, fullSize=false, coordinates=[[13.444304, 144.7875], [13.444304, 144.7975]], markers=[], showGoogleMapsButton=true }) {

    const [waypoints, setWaypoints] = useState([]);
    const [mapApiKey, setMapApiKey] = useState("");

    useEffect(() => {

        setWaypoints(coordinates.map(coord => L.latLng(coord[0], coord[1])));
        
    }, [coordinates]);

    useEffect(() => {

        const fetchMapApiKey = async () => {
            try {
                
                const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/mapApiKey`, { credentials: "include" });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                console.log("Fetched map API key:", data.mapApiKey);
                setMapApiKey(data.mapApiKey);
                
            } catch (err) {
                console.error("Error fetching map API key:", err);
                setMapApiKey(null);
            }
        }
        
        fetchMapApiKey();

    }, [])

    // 13.434334, 144.803045

    const defaultIcon = L.icon({
        iconUrl: markerIcon,
        shadowUrl: markerShadow,
        iconAnchor: [12, 41] // Adjust the anchor point as needed
    });

    L.Marker.prototype.options.icon = defaultIcon;
    
    function RoutingMachine() {

        const map = useMap();

        const instance = L.Routing.control({
            waypoints: [
                L.latLng(13.434334, 144.803045),
                ...waypoints
            ],
            routeWhileDragging: true,
        }).addTo(map);
        
        return instance;

    }

    const RoutingMachineControl = directions ? createControlComponent(RoutingMachine) : null;

    function handleGoogleMaps() {
        if (waypoints.length === 0) return;

        let baseUrl = "https://www.google.com/maps/dir/";

        waypoints.forEach((waypoint, index) => {
            const lat = waypoint.lat;
            const lng = waypoint.lng;
            // Append each waypoint to the URL
            baseUrl += `${lat},${lng}/`;
        });

        window.open(baseUrl, '_blank');

    }

  return (
    <Grid>
        <Grid>
            <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: fullSize && "100%", width: fullSize && "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {/* <Marker position={center}>
                    <Popup>
                    A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker> */}
                { markers.map((marker, index) => (
                    <Marker icon={defaultIcon} key={index} position={marker.position} zIndexOffset={1}>
                        <Popup>
                            Name: {marker.popupText}
                        </Popup>
                    </Marker>
                )) }
                { directions ? <RoutingMachineControl /> : null }
            </MapContainer>
        </Grid>
        <Grid>
            { showGoogleMapsButton && (
                <Button variant="contained" onClick={handleGoogleMaps}>Check Waypoints in Google Maps</Button>
            )}
        </Grid>
    </Grid>
  );
};

export default InteractiveMap;