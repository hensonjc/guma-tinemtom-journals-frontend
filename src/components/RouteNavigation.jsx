import { Grid, Typography } from "@mui/material";
import { Outlet } from "react-router";
import useSWR from "swr";
import Authentication from "../pages/Authentication";
import { useEffect } from "react";
import constants from "../utils/constants.js";

function RouteNavigation({ name, requiresAuthentication=false }) {

    const { data, isLoading, error, mutate } = useSWR("/v1/auth/checkSession", async () => {
        const response = await fetch(`${constants.BACKEND_SERVER}/v1/auth/checkSession`, {
            method: "GET",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error("Failed to check session");
        }

        return response.json();

    }, { revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false, revalidateOnMount: false, shouldRetryOnError: false });

    useEffect(() => {
        mutate();
    }, []);



    if (isLoading) {

        return (
            <Grid container direction="column" sx={{ width: "100%" }}>
                <Grid>
                    <Typography variant="h1">Loading...</Typography>
                </Grid>
            </Grid>
        );

    }
 
    if (requiresAuthentication) {

        if (error || !data?.validSession) {

            return (
                <Grid container direction="column" sx={{ width: "100%" }}>
                    <Grid>
                        <Typography variant="h1">Authentication</Typography>
                    </Grid>
                    <Grid direction="row" sx={{ marginTop: "1rem", marginBottom: "1rem", width: "100%" }} container>
                        <Authentication mutate={mutate} />
                    </Grid>
                </Grid>
            );


        }
    }

        return (
            <Grid container direction="column" sx={{ width: "100%" }}>
                <Grid>
                    <Typography variant="h1">{name}</Typography>
                </Grid>
                <Grid direction="row" sx={{ marginTop: "1rem", marginBottom: "1rem", width: "100%" }} container>
                    <Outlet />
                </Grid>
            </Grid>
        );


    }


export default RouteNavigation;



