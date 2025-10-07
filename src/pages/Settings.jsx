import { Grid, Typography, ButtonGroup, Button, TextField, Select, MenuItem, InputLabel } from "@mui/material";
import { useState, useEffect } from "react";

import constants from "../utils/constants";

function Settings() {

        const [username, setUsername] = useState("");
        const [password, setPassword] = useState("");
        const [role, setRole] = useState("viewer");
        const [email, setEmail] = useState("");
        const [accountId, setAccountId] = useState("");

        useEffect(() => {

            async function fetchAccountDetails() {
                try {
                    
                    const response = await fetch(`${constants.BACKEND_SERVER}/v1/account/me`, { credentials: "include" });
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    
                    const data = await response.json();
                    setUsername(data.account.username);
                    setEmail(data.account.email);
                    setRole(data.account.role);
                    setAccountId(data.account._id);

                } catch (err) {
                    console.error("Error fetching account details:", err);
                }

            }

            fetchAccountDetails();

        }, [])

        const onSubmitHandler = async function(event) {
    
            const formData = new FormData();

            formData.append("username", username);
            password ? formData.append("password", password) : null;
            formData.append("email", email);

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/account/me`, {
                method: "POST",
                credentials: "include",
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            });
    
            if (!response.ok) {
                console.error("Failed to create entity:", response.statusText);
                alert("Failed to create entity: " + response.statusText);
                return;
            }
    
            const result = await response.json();
            console.log("Account created successfully:", result);
            alert("Account created successfully");
    
        }
    
        return (
            <Grid container direction="column" sx={{ width: "100%" }}>
                <Grid container sx={{ width: "100%" }}>
                    <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                        Modify your account
                    </Typography>
                </Grid>
                <Grid container direction="column" sx={{ width: "100%" }} alignItems="flex-start" justifyContent="flex-start">
                    <Grid>
                        <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                            Use this form to modify your account.
                        </Typography>
                    </Grid>              
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="Username"
                            variant="outlined"
                            fullWidth
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="Email"
                            variant="outlined"
                            fullWidth
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />  
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="Password"
                            type="password"
                            variant="outlined"
                            fullWidth
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                </Grid>
                <Grid sx={{ width: "100%" }}>
                    <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                        <Button onClick={onSubmitHandler}>Submit Changes</Button>
                    </ButtonGroup>
                </Grid>
            </Grid>
        );


};

export default Settings;