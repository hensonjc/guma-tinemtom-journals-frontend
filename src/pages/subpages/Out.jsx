import { Grid, Typography, Accordion, AccordionSummary, AccordionDetails, Button, TextField } from '@mui/material';
import { useParams } from 'react-router';
import { useState, useEffect } from "react";
import useSWR from 'swr';

import dayjs from 'dayjs';

import InteractiveMap from '../../components/InteractiveMap';
import Tracking from '../../components/Tracking';
import ErrorSubPage from './ErrorSubPage';
import Collaborators from '../../components/Collaborators';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';

import constants from '../../utils/constants.js';

import useNavigationData from '../../utils/useNavigationData';

import Loading from './Loading.jsx';

import TagsManager from '../../components/TagsManager.jsx';

function Out() {

    const params = useParams();
    const [latitude, setLatitude] = useState(0);
    const [longitude, setLongitude] = useState(0);
    const [navigate, _] = useNavigationData();

    // fields
    const [ date, setDate ] = useState();
    const [ notes, setNotes ] = useState("");

    const [isCollaboratorOnThisAppointment, setIsCollaboratorOnThisAppointment] = useState(false);

    const fetcher = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/${params.id}`, { credentials: "include" });

        if (!response.ok) {
            console.error("Fetching appointment data for ID:", id || params.id);
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // temporarily putting this here. need to refactor later.
        setIsCollaboratorOnThisAppointment(data.isCollaboratorForOutreach);

        return data.entity;
    
    }

    const convertToAppointment = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/convert/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!response.ok) {
            console.error("Error converting outreach to appointment:", response.statusText);
            throw new Error(`HTTP error! status: ${response.status}`);
        };

        const data = await response.json();

        if (data) {
            console.log("Outreach converted to appointment successfully:", data);
            navigate(`/appointments/manage/${params.id}`);
        }

    };

    const updateOutreach = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/update/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                outreachScheduledDate: date,
                outreachNotes: notes
            }),
            credentials: 'include'
        });

        if (!response.ok) {
            alert("Failed to update outreach.")
            console.error("Error updating outreach:", response.statusText);
            throw new Error(`HTTP error! status: ${response.status}`);
        };

        

        const data = await response.json();

        alert("Successfully updated outreach");

        if (data) {
            console.log("Outreach updated successfully:", data);
            navigate(`/outreach/manage/${params.id}`);
        }

    };

    const becomeCollaborator = async () => {

        if (!confirm("Are you sure you want to collaborate on this outreach?")) {

            return;

        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/claim/${params.id}`, {
            method: "PUT",
            credentials: "include"
        });

        const data = response.json();

        if (!response.ok) {
            console.error("Failed to claim outreach:", response.statusText);
            alert("Failed to claim outreach: " + response.statusText);
            return;
        }

        console.log(data);

        if (data) {
            console.log("Claimed outreach successfully.");
            alert("Claimed outreach successfully.");
        }

    }

    const unbecomeCollaborator = async () => {
        if (!confirm("Are you sure you want to remove yourself as a collaborator on this appointment?")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/unclaim/${params.id}`, {
            method: "PUT",
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Failed to remove as collaborator:", response.statusText);
            alert("Failed to remove as collaborator: " + response.statusText);
            return;
        }
        
        if (data) {
            console.log("Successfully removed as collaborator");
            alert("Successfully removed as a collaborator");
        }


    }

    const markAsComplete = async () => {
        if (!confirm("Are you sure you want to mark this outreach as complete? This action cannot be undone.")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/complete/${params.id}`, {
            method: "PUT",
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Failed to mark outreach as complete:", response.statusText);
            alert("Failed to mark outreach as complete: " + response.statusText);
            return;
        }

        if (data) {
            console.log("Outreach marked as complete successfully.");
            alert("Outreach marked as complete successfully.");
        }

    }

    const { data, isLoading, error } = useSWR(`/v1/entities/${params.id}`, fetcher);

    useEffect(() => {

        if (data === undefined) return;

        setLatitude(data?.location.coordinates[1]);
        setLongitude(data?.location.coordinates[0]);
        setDate(dayjs(data?.outreachInformation.outreachScheduledDate));
        setNotes(data?.outreachInformation?.outreachNotes);

    }, [data]);

    console.log("out collaborators:", data?.outreachInformation?.collaborators);

    if (error) {
        return <ErrorSubPage message="Failed to load outreach data. Please try again later." />;
    }

    return (
        <>
        { !params.hasOwnProperty("id") || isLoading ? 
        <Loading /> : 
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Outreach Details for ID: {params.id}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Name: {data?.name || "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Type: {data?.type || "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Status: {data?.status || "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Created At: {data?.createdAt ? new Date(data.createdAt).toLocaleString() : "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Updated At: {data?.updatedAt ? new Date(data.updatedAt).toLocaleString() : "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Completed At: {data?.outreachInformation?.completedAt ? new Date(data.outreachInformation.completedAt).toLocaleString() : "N/A"}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Outreach Status and Tracking</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Tracking entityId={data?._id} trackingAPI={`${constants.BACKEND_SERVER}/v1/entities/outreach/tracking/push/${data?._id}`} trackingData={data["outreachInformation"]["outreachSteps"]}/>
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Outreach Location</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        {
                            latitude !== 0 && longitude !== 0 ?
                                <InteractiveMap center={[latitude, longitude]} coordinates={[[latitude, longitude]]}/>
                            :
                            null
                        }     
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Options</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <Grid item>
                                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                                    You can view the overall entity information here.
                                </Typography>
                                <Button variant="outlined" color="primary" onClick={() => navigate(`/entities/manage/${params.id}`)}>
                                    View Entity
                                </Button>
                            </Grid>
                            <Grid item>
                                <Typography variant="body1" sx={{ marginBottom: "1rem"}}>
                                    If the outreach is successful, you can choose to convert it into an appointment.
                                </Typography>
                                <Button variant="contained" color="primary" onClick={convertToAppointment}>
                                    Create Appointment
                                </Button>
                            </Grid>
                            <Grid item>
                                <Typography variant="body1" sx={{ marginTop: "1rem", marginBottom: "1rem"}}>
                                    If you are participating, you can add yourself as a collaborator. You can also remove yourself as a collaborator as well.
                                </Typography>
                                {
                                        isCollaboratorOnThisAppointment ?
                                    <Button variant="contained" color="secondary" onClick={unbecomeCollaborator}>
                                        Remove as Collaborator
                                    </Button>
                                    :
                                    <Button variant="contained" color="primary" onClick={becomeCollaborator}>
                                        Become Collaborator
                                    </Button>
                                }
                            </Grid>
                            <Grid item>
                                <Typography variant="body1" sx={{ marginTop: "1rem", marginBottom: "1rem"}}>
                                    If the outreach has been completed, you can mark it as complete here.
                                </Typography>
                                {
                                    data?.outreachInformation?.completed ?
                                    <Button variant="contained" color="success" disabled>
                                        Outreach Completed
                                    </Button>
                                    :
                                    <Button variant="contained" color="success" onClick={markAsComplete}>
                                        Mark as Complete
                                    </Button>
                                }
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Edit Outreach</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <Typography variant="body1" sx={{ marginBottom: "1rem"}}>
                                You can edit outreach related parameters here.
                            </Typography>
                        </Grid>
                        <Grid container direction="column" sx={{ marginBottom: "0.3rem" }}>
                            <Typography variant="body1" sx={{ fontWeight: "bolder" }}>
                                You can write down your notes regarding the outreach here.
                            </Typography>                            
                        </Grid>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <TextField label="Outreach Notes" variant="outlined" fullWidth value={notes} onChange={(e) => setNotes(e.target.value)} />
                        </Grid>
                        <Grid container direction="column" sx={{ marginBottom: "0.3rem" }}>
                            <Typography variant="body1" sx={{ fontWeight: "bolder" }}>
                                You can schedule the outreach here.
                            </Typography>                            
                        </Grid>
                        <Grid container direction="row" sx={{ marginBottom: "1rem" }}>
                            <Grid item>
                                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                                        <DateTimePicker label="Scheduled Date and Time" value={dayjs(date)} onChange={(newValue) => setDate(newValue)} />
                                    </LocalizationProvider>
                            </Grid>
                        </Grid>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <Button variant="contained" color="primary" onClick={updateOutreach}>Submit Changes</Button>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }} >
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Collaborators</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Collaborators collaborators={data?.outreachInformation.collaborators} />
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Audit Log</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                            Additional details about the outreach will go here.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
             </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Tags</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <TagsManager tags={data?.tags || []} />
                    </AccordionDetails>
                </Accordion>
            </Grid>
        </Grid>
        }
        </>

    );

};

export default Out;