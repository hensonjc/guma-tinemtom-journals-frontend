import { Grid, Typography, Button } from "@mui/material";
import { useState, useEffect } from "react";

import useNavigationData from "../utils/useNavigationData";

import constants from "../utils/constants";

function LogOff() {

    const [navigate, _] = useNavigationData();
    const [loggingOff, setLoggingOff] = useState(false);
    const [loggedOff, setLoggedOff] = useState(false);

    useEffect(() => {

        if (loggingOff) return;
        setLoggingOff(true);

        const logOff = async () => {

            try {
                const response = await fetch(`${constants.BACKEND_SERVER}/v1/auth/logout`, {
                    method: "POST",
                    credentials: "include"
                });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                setLoggingOff(false);
                setLoggedOff(true);
                console.log("Logged off successfully.");
            } catch (error) {
                console.error("Error logging off:", error);
            }
        }

        logOff();

    }, [])

      return (
        <Grid container direction="column" sx={{ width: "100%" }} rowGap={2}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    {
                        loggedOff ? "You have been logged off." : "Logging you off..."
                    }
                </Typography>
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    {
                        loggedOff ? "You have successfully logged off. Please close the browser tab or navigate to another page." : "Please wait while we log you off..."
                    }
                </Typography>
            </Grid>
        </Grid>
    );


};

export default LogOff;