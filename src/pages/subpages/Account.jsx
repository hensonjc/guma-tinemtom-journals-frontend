import { Grid, Typography, Accordion, AccordionSummary, AccordionDetails, Button, TextField } from '@mui/material';
import { useState, useEffect } from "react";
import { useParams } from 'react-router';
import useSWR from 'swr';

import constants from '../../utils/constants';

import useNavigationData from '../../utils/useNavigationData';

import ErrorSubPage from './ErrorSubPage';
import Loading from './Loading';

function Account() {

    const params = useParams();

    const [navigate, _] = useNavigationData();

    // for fields

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [self, setSelf] = useState(false);

    const fetcher = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/accounts/${params.id}`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            data.account = {...data.account, self: data.self};

            return data.account;

        } catch (error) {
            console.error("Error fetching account:", error);
            return null;
        }

    }

    const onSaveChanges = async () => {

        const formData = new FormData();
        formData.append("username", username);
        formData.append("email", email);
        formData.append("role", role);

        if (password && password.trim() !== "" && password.length >= 8) {
            formData.append("password", password);
        }

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/accounts/${params.id}`, {
                method: "PUT",
                body: formData,
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log("Account updated successfully:", result);
            // Optionally, you can add a success message or redirect the user
            alert("Account updated successfully!");

        } catch (error) {
            console.error("Error updating account:", error);
            alert("Failed to update account. Please try again.");
        }

    }

    const onDeleteAccount = async () => {

        if (!confirm(`Are you sure you want to delete this account with ID ${params.id}? This action cannot be undone.`)) {
            return;
        }

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/accounts/delete/${params.id}`, {
                method: "DELETE",
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log("Account deleted successfully:", result);
            alert("Account deleted successfully!");
            navigate("/accounts/manage");

        } catch (error) {
            console.error("Error deleting account:", error);
            alert("Failed to delete account. Please try again.");
        }

    }

    const { data, isLoading, error } = useSWR(`/v1/accounts/${params.id}`, fetcher);

    useEffect(() => {

        if (data) {
            console.log("Account data loaded:", data);
            setUsername(data.username || "");
            setEmail(data.email || "");
            setRole(data.role || "");
            setSelf(data.self || false);
        }

    }, [data]);

    if (error) {
        return <ErrorSubPage message="Failed to load account data. Please try again later." />;
    }

    return (
        <>
        { !params.hasOwnProperty("id") || isLoading ? 
        <Loading /> : 
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Account Details for ID: {params.id}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Username: {data?.username || "N/A"}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Actions</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column">
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                                    You can delete this account here.
                                </Typography>
                            </Grid>
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                {
                                    self ? <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                                                You cannot delete your own account.
                                            </Typography>
                                    : <Button variant="contained" color="error" onClick={onDeleteAccount}>Delete Account</Button>
                                }
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Schedule</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column">
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                                    Here is this user's posted schedule.
                                </Typography>
                            </Grid>
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                {
                                    data?.availabilityList && data.availabilityList.length > 0 ? 
                                    data.availabilityList.map((item, index) => (
                                        <Typography key={index} variant="body2" sx={{ marginBottom: "0.5rem" }}>
                                            {new Date(item.startTime).toLocaleString()} - {new Date(item.endTime).toLocaleString()}
                                        </Typography>
                                    ))
                                    : <Typography variant="body2" sx={{ marginBottom: "0.5rem" }}>
                                        No availability posted.
                                    </Typography>
                                }
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Edit Account</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {
                            self ? <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                                        You cannot edit your own account from here. Please use the "Account Settings" page to make changes to your own account.
                                    </Typography>
                            : 
                            <Grid container direction="column">
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <TextField
                                    label="Username"
                                    value={username}
                                    onChange={(e) => {
                                        setUsername(e.target.value);
                                    }}
                                />
                            </Grid>
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <TextField
                                    label="Password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                    }}
                                />
                            </Grid>
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <TextField
                                    label="Confirm Password"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value);
                                    }}
                                />
                            </Grid>
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <TextField
                                    label="Email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                    }}
                                />
                            </Grid>
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <TextField
                                    label="Role"
                                    value={role}
                                    onChange={(e) => {
                                        setRole(e.target.value);
                                    }}
                                />
                            </Grid>
                            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                                <Button variant="contained" onClick={onSaveChanges} disabled={!(password === confirmPassword)}>Save Changes</Button>
                            </Grid>
                        </Grid>
                        }
                    </AccordionDetails>
                </Accordion>
             </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Audit Log</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                            Additional details about the entity will go here.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
             </Grid>
        </Grid>
        }
        </>

    );

};

export default Account;