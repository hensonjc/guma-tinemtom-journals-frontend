import { Grid, Typography, Card, CardContent } from "@mui/material";

import useSWR from "swr";

import ChartGauge from "./ChartGauge";

import constants from "../utils/constants";

function MeasuringMetric({ count, percent, total }) {

    return (
        <>
         <Typography variant="h4" textAlign={"center"}>
            {count}
         </Typography>
         {
            percent !== undefined &&
            <Typography variant="body2" textAlign={"center"}>
                {percent}% of total entities ({total})
            </Typography>
         }
        </>
    );

}

function MeasuringChartGauge({ count, total, percent }) {

    return (
        <>
            <ChartGauge value={count} valueMax={total} />
            <Typography variant="body2" textAlign={"center"}>
                {percent}% of total entities ({total})
            </Typography>
        </>  
    );

}

function MeasuringDashboardElement({ element }) {

    const fetcher = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/count/two-variable-statistics/${element?._id}`, {
            method: "GET",
            credentials: "include"
        });

        const data = await response.json();

        console.log("Fetched data for element:", data);

        return data;

    }

    const { data, error, isLoading } = useSWR(`${constants.BACKEND_SERVER}/v1/data/count/two-variable-statistics/${element?._id}`, fetcher);

    if (error) {
        return (
            <Grid item xs={3}>
                <Card sx={{ maxWidth: 345, height: "100%" }}>
                    <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
                        <Typography variant="h6" textAlign={"center"} fontSize={"0.75rem"}>
                                {element?.title}
                        </Typography>
                        <Typography variant="body2" color="error" textAlign="center">
                            Error loading data.
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        );
    }

    if (isLoading) {
        return (
            <Grid item xs={3}>
                <Card sx={{ maxWidth: 345, height: "100%" }}>
                    <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
                        <Typography variant="h6" textAlign={"center"} fontSize={"0.75rem"}>
                                {element?.title}
                        </Typography>
                        <Typography variant="body2" textAlign="center">
                            Loading...
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        );
    }

    return (

        <Grid item xs={3}>
            <Card sx={{ maxWidth: 345, height: "100%" }}>
                <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
                    <Typography variant="h6" textAlign={"center"} fontSize={"0.75rem"}>
                            {element?.title}
                    </Typography>
                    {
                        element?.visual === "metric" ? <MeasuringMetric count={data?.count} percent={Math.round(data?.percent)} total={data?.total} /> 
                        : element?.visual === "gauge" ? <MeasuringChartGauge count={data?.count} total={data?.total} percent={Math.round(data?.percent)}/>
                        : null
                    }
                </CardContent>
            </Card>
        </Grid>

    );

};

export default MeasuringDashboardElement