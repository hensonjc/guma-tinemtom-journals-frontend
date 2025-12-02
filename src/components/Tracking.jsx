import { Grid, Typography, Select, MenuItem, Button, Divider } from "@mui/material";
import { useState } from "react";

function Tracking({ isAppointment = false, trackingAPI, trackingData, entityId, mutate=() => {} }) {

    const [step, setStep] = useState("");

    const onPushHandler = async () => {

        const data = await fetch(trackingAPI, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                entityId,
                step
            }),
            credentials: 'include',
        });

        if (!data.ok) {
            console.error("Error pushing status:", data.statusText);
            throw new Error(`HTTP error! status: ${data.status}`);
        }

        const response = await data.json();

        mutate();

        if (response) {
            alert("Successfully pushed status");
            console.log("Status pushed successfully:", response);
        }

        setStep("");

    }

    return (
        <Grid container direction="column" sx={{ width: "100%", minHeight: "200px" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                    Tracking
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                    <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                        Push New Status to Stack
                    </Typography>
                    <Typography variant="body2">
                            This feature allows you to push a new status to the stack for tracking purposes.
                    </Typography>
                    <Grid container direction="row" sx={{ marginTop: "1rem" }}>
                        <Select
                            value={step}
                            onChange={(e) => setStep(e.target.value)}
                            defaultValue=""
                            sx={{ width: "200px" }}>
                                <MenuItem value="">Select Status</MenuItem>
                                {isAppointment ? <MenuItem value="Scheduled">Scheduled</MenuItem> : <MenuItem value="Planned">Planned</MenuItem>}
                                <MenuItem value="Navigating">On Our Way</MenuItem>
                                <MenuItem value="Arrived">Arrived</MenuItem>
                                {isAppointment ? <MenuItem value="InProgress">Survey In Progress</MenuItem> : <MenuItem value="DroppedOff">Outreach Material Dropped Off</MenuItem>}
                                {isAppointment && <MenuItem value="Completed">Survey Completed</MenuItem>}
                                {!isAppointment && <MenuItem value="Accepted">Accepted Survey Session</MenuItem>}
                                {!isAppointment && <MenuItem value="FollowUp">Follow Up Scheduled</MenuItem>}
                                {!isAppointment && <MenuItem value="Rejected">Rejected Survey Session</MenuItem>}
                                <MenuItem value="Cancelled">Cancelled</MenuItem>
                                <MenuItem value="Delayed">Delayed</MenuItem>
                                <MenuItem value="Cannot Locate">Cannot Locate</MenuItem>
                                <MenuItem value="Unreachable">Unreachable</MenuItem>
                                <MenuItem value="Unsafe">Unsafe</MenuItem>
                                <MenuItem value="Commercial Building">Commercial Building</MenuItem>
                                <MenuItem value="Government Building">Government Building</MenuItem>
                                <MenuItem value="Weather Conditions">Weather Conditions</MenuItem>
                                <MenuItem value="Staff Emergency">Emergency</MenuItem>
                                <MenuItem value="Rescheduled">Rescheduled</MenuItem>
                        </Select>
                        <Button onClick={onPushHandler} variant="contained" color="primary" width="10%">
                            Push Status
                        </Button>
                    </Grid>
                    <Divider orientation="horizontal" flexItem sx={{ marginTop: "1rem", marginBottom: "1rem" }} />
                    <Grid container direction="column" sx={{ marginTop: "1rem" }}>
                        {
                            trackingData && trackingData.length > 0 ? (
                                trackingData.map((item, index) => {
                                    return <Grid key={index} container direction="row" sx={{ marginBottom: "0.5rem" }}>
                                        <Typography variant="body2" sx={{ marginRight: "1rem" }}>
                                            {new Date(item.timestamp).toLocaleString()}:
                                        </Typography>
                                        <Typography variant="body2">
                                            {item.step}
                                        </Typography>
                                    </Grid>
                    })
                            ) : (
                                <Typography variant="body2">No tracking data available.</Typography>
                            )
                        }
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );

};

export default Tracking;