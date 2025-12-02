import { Grid, Typography, Button } from "@mui/material";

import constants from "../../utils/constants.js";

function DataExporter() {

    const exportEntitiesHandler = async function() {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/export/entities`, {
            method: "GET",
            credentials: "include"
        });

        if (!response.ok) {
            console.error("Failed to export entities:", response.statusText);
            alert("Failed to export entities: " + response.statusText);
            return;
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'entities_export.csv');
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);

    }
    
    return (
        <Grid container sx={{ marginBottom: "1rem" }} direction="column">
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Data Exporting
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    You can export the data of the application in various formats for external use.
                </Typography>
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Button onClick={exportEntitiesHandler}>Export All Entities</Button>
            </Grid>
        </Grid>
    );


};

export default DataExporter;