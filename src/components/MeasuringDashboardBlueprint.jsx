import { Grid, Typography } from "@mui/material";
import { useState } from "react";

import MeasuringDashboardManagement from "./MeasuringDashboardManagement";

import constants from "../utils/constants";

import useSWR from "swr";

function MeasuringDashboardBlueprint() {

    const fetcher = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/elements`, {
            method: "GET",
            credentials: "include"
        });

        const data = response.json();

        return data;

    }

    const { data, error, isLoading } = useSWR(`${constants.BACKEND_SERVER}/v1/data/elements`, fetcher);

    console.log(data);

    return (
        <Grid container sx={{ marginBottom: "1rem" }} direction="row" spacing={2}>
            {
                !isLoading ? data?.elements?.map((element, index) => <MeasuringDashboardManagement key={index} adder={false} element={element} />) : null
            }
            <MeasuringDashboardManagement adder={true} />
        </Grid>
    );

};

export default MeasuringDashboardBlueprint