import { Grid, Typography, ButtonGroup, Button, TextField, Select, MenuItem, InputLabel } from "@mui/material";
import { useState, useEffect } from "react";
import constants from "../utils/constants";

function Authentication({ mutate }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [authenticating, setAuthenticating] = useState(false);
    const [submittedInvalidCredentials, setSubmittedInvalidCredentials] = useState(false);
    const [loggedIn, setLoggedIn] = useState(false);

    useEffect(() => {

        if (loggedIn) {

            mutate();

        }

    }, [loggedIn]);

    const onLoginHandler = async () => {

        const formData = new FormData();

        formData.append("username", username);
        formData.append("password", password);

        setAuthenticating(true);
        setSubmittedInvalidCredentials(false);

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/auth/login`, {
            method: "POST",
            body: formData,
            credentials: "include"
        });

        if (!response.ok) {
            setAuthenticating(false);
            setSubmittedInvalidCredentials(true);
            console.error("Failed to log in:", response.statusText);
            return;
        }

        const result = await response.json();

        setAuthenticating(false);
        setLoggedIn(true);

        console.log("Logged in successfully:", result);

    }

      return (
        <Grid container direction="column" sx={{ width: "100%" }} rowGap={2}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Log In
                </Typography>
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    Using the control panel requires you to log in. Please enter your credentials to access the system.
                </Typography>
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                {
                    submittedInvalidCredentials 
                    &&
                    <Typography variant="body1" sx={{ color: "red", marginBottom: "1rem" }}>
                        Invalid Credentials. Please try again.
                    </Typography>
                }
                {
                    loggedIn
                    &&
                    <Typography variant="body1" sx={{ color: "green", marginBottom: "1rem" }}>
                        Successfully logged in!
                    </Typography>
                }
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <TextField
                    label="Username"
                    variant="outlined"
                    fullWidth
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    sx={{ marginBottom: "1rem" }}
                    disabled={authenticating}
                />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <TextField
                    label="Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ marginBottom: "1rem" }}
                    disabled={authenticating}
                />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={onLoginHandler} disabled={authenticating}>Log In</Button>
                </ButtonGroup>
            </Grid>
        </Grid>
      );


};

export default Authentication;