import { Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import MeasuringDashboardElement from "./MeasuringDashboardElement";

import useSWR from "swr";

import constants from "../utils/constants";

function MeasuringDashboard() {

    const fetcher = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/elements`, {
            method: "GET",
            credentials: "include"
        });

        const data = await response.json();

        return data;

    };

    const { data, error, isLoading } = useSWR(`${constants.BACKEND_SERVER}/v1/data/elements`, fetcher);


    return (
        <Grid container sx={{ marginBottom: "1rem" }} direction="row" columns={3}>
            {
                data?.elements?.map((element, index) => {
                    console.log(element, index);
                    return <MeasuringDashboardElement key={element._id} element={element} />
                })
            }
        </Grid>
    );

};

export default MeasuringDashboard