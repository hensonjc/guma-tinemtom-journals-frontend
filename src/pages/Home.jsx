import { Outlet } from "react-router";
import NavigationMenu from "../components/NavigationMenu";

import { Button, Grid } from "@mui/material";
import Page from "../components/Page";

import MeasuringDashboard from "../components/MeasuringDashboard";

function Home({ children }) {



    return (
        <>
        <Grid container>
            <Grid size="grow">
                <NavigationMenu />
            </Grid>
            <Grid size={{ "lg": 9.55, "md": 9, "sm": 11, "xs": 11 }} sx={{paddingTop: "1rem", paddingRight: "1rem", paddingLeft: "1rem", paddingBottom: "1rem"}}>
                <Page>
                    {
                        children ? children : null
                    }
                    <Outlet />
                </Page>
            </Grid>
        </Grid>
        </>       
    );

}

export default Home;
