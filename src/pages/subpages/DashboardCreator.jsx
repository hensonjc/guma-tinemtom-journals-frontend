import { Grid, Typography, Chip, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";

import constants from "../../utils/constants.js";

import MeasuringDashboardBlueprint from "../../components/MeasuringDashboardBlueprint.jsx";

function DashboardCreator() {

    return (
        <Grid container sx={{ marginBottom: "1rem" }} direction="column">
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Dashboard Creator
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    You can create your dashboard elements here.
                </Typography>
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <MeasuringDashboardBlueprint />
            </Grid>
        </Grid>
    );


};

export default DashboardCreator;