import { Grid, Typography, ButtonGroup, Button, TextField, Select, MenuItem, InputLabel } from "@mui/material";
import { useState } from "react";

import constants from "../../utils/constants";

function AccountAdder() {

        const [username, setUsername] = useState("");
        const [password, setPassword] = useState("");
        const [role, setRole] = useState("viewer");
        const [email, setEmail] = useState("");

        const onSubmitHandler = async function(event) {
    
            const formData = new FormData();

            formData.append("username", username);
            formData.append("password", password);
            formData.append("role", role);
            formData.append("email", email);

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/accounts/create`, {
                method: "POST",
                credentials: "include",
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

            setUsername("");
            setPassword("");
            setRole("viewer");
            setEmail("");
    
        }
    
        return (
            <Grid container direction="column" sx={{ width: "100%" }}>
                <Grid container sx={{ width: "100%" }}>
                    <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                        Add Account
                    </Typography>
                </Grid>
                <Grid container direction="column" sx={{ width: "100%" }} alignItems="flex-start" justifyContent="flex-start">
                    <Grid>
                        <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                            Use this form to create a new account.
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
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <InputLabel id="role-label">Role</InputLabel>
                        <Select
                            label="Role"
                            variant="outlined"
                            fullWidth
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            labelId="role-label"
                            sx={{ marginBottom: "1rem" }}
                        >
                            <MenuItem value="viewer">Viewer</MenuItem>
                            <MenuItem value="editor">Editor</MenuItem>
                            <MenuItem value="admin">Admin</MenuItem>
                        </Select>
                    </Grid>
                </Grid>
                <Grid sx={{ width: "100%" }}>
                    <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                        <Button onClick={onSubmitHandler}>Create Account</Button>
                    </ButtonGroup>
                </Grid>
            </Grid>
        );
};

export default AccountAdder;