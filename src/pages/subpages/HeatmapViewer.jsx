import { Grid, Typography, TextField, Button, Select, MenuItem, InputLabel } from '@mui/material';
import { useRef, useState, useEffect } from 'react';

import InteractiveMap from '../../components/InteractiveMap';

import constants from '../../utils/constants';
import dataExportingConstants from '../../utils/dataExportingConstants';

function DataExportingSelector({ prompt, callback }) {

    const onSelectHandler = (event) => {
        const selectedValue = event.target.value;
        console.log(`Selected ${prompt}:`, selectedValue);
        callback(selectedValue);
    }

    return (
        <>
            <InputLabel id="data-exporting-format-label">{prompt}</InputLabel>
            <Select fullWidth labelId="data-exporting-format-label" id="data-exporting-format-select" label={prompt} defaultValue='' onChange={onSelectHandler}>
                {
                    dataExportingConstants.map((option, index) => (
                        <MenuItem key={index} value={option}>{option}</MenuItem>
                    ))
                }
            </Select>
        </>
    );

};

function HeatmapViewer() {   

    const [variable, setVariable] = useState("");
    const [value, setValue] = useState("");
    const coordinates = useRef();
    const [done, setDone] = useState(false);

    const fetcher = async (callback) => {

        setDone(false);

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/elements?variable=${encodeURIComponent(variable)}&value=${encodeURIComponent(value)}`, {
            method: "GET",
            credentials: "include"
        });

        const data = await response.json();

        console.log(data);

        callback(data);
    };

    return (
        <>
            <Grid container direction="column" sx={{ width: "100%" }}>
                <Grid item sx={{ marginBottom: "1rem" }}>
                    <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                        Heatmap Viewer
                    </Typography>
                    <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                        This section allows you to view heatmaps based on the data collected. Use the interactive map below to explore different areas and their corresponding heatmap data.
                    </Typography>
                </Grid>
                <Grid item sx={{ marginBottom: "1rem" }}>
                    <Typography variant="h6" sx={{ marginBottom: "0.5rem" }}>
                        Heatmap Configuration
                    </Typography>
                    <Grid container spacing={2}>
                        <Grid item lg={4} md={6} sm={12} xs={12}>
                            <DataExportingSelector prompt="Select Variable for Heatmap" callback={(value) => setVariable(value)} />
                        </Grid>
                    </Grid>
                    <Grid container spacing={2} sx={{ marginTop: "1rem" }}>
                        <Grid item lg={4} md={6} sm={12} xs={12}>
                            <TextField fullWidth label="Value" variant="outlined" onChange={(e) => setValue(e.target.value)} />
                        </Grid>
                        <Grid item lg={4} md={6} sm={12} xs={12} sx={{ display: "flex", alignItems: "center" }}>
                            <Button variant="contained" onClick={() => fetcher((data) => {
                                const parsedCoordinates = data?.elements?.map(element => ({
                                    position: [element.location.coordinates[1], element.location.coordinates[0]],
                                    popupText: element._id
                                }));
                                coordinates.current = parsedCoordinates;
                                console.log(coordinates.current);
                                setDone(true);
                            })}>Generate Heatmap</Button>
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item>
                   {
                    done ? <InteractiveMap directions={false} showGoogleMapsButton={false} coordinates={[]} markers={coordinates.current}/> : null
                   } 
                </Grid>
            </Grid>
        </>
    );


};

export default HeatmapViewer;