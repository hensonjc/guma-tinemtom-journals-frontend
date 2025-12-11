// import { useState, useEffect } from 'react';
import { Grid, Typography, Accordion, AccordionSummary, AccordionDetails, TextField, Button } from '@mui/material';
import { useParams } from 'react-router';
import useSWR from 'swr';
import { useState, useEffect } from "react";

import Tracking from '../../components/Tracking';
import InteractiveMap from '../../components/InteractiveMap';
import Collaborators from '../../components/Collaborators';

import useNavigationData from '../../utils/useNavigationData';

import ErrorSubPage from './ErrorSubPage';
import Loading from './Loading';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';

import dayjs from 'dayjs';

import constants from '../../utils/constants';

import TagsManager from '../../components/TagsManager';

// Individual appointment page by ID.
function Appointment() {

    const params = useParams();
    const [latitude, setLatitude] = useState(0);
    const [longitude, setLongitude] = useState(0);
    const [navigate, _] = useNavigationData();

    const [isCollaboratorOnThisAppointment, setIsCollaboratorOnThisAppointment] = useState(false);

    // fields
    const [ date, setDate ] = useState();
    const [ notes, setNotes ] = useState("");

    const fetcher = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/${params.id}`, { credentials: "include" });

        if (!response.ok) {
            console.error("Fetching appointment data for ID:", id || params.id);
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // temporarily putting this here. need to refactor later.
        setIsCollaboratorOnThisAppointment(data.isCollaboratorForAppointment);

        return data.entity;
    
    };

    const updateAppointment = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointment/update/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                appointmentScheduledDate: date,
                appointmentNotes: notes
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

        if (!confirm("Are you sure you want to collaborate on this appointment?")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointment/claim/${params.id}`, {
            method: "PUT",
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Failed to add as collaborator:", response.statusText);
            alert("Failed to add as collaborator: " + response.statusText);
            return;
        }

        if (data) {

            console.log("Successfully added as collaborator");
            alert("Successfully added as a collaborator");

        }

    }

    const unbecomeCollaborator = async () => {
        if (!confirm("Are you sure you want to remove yourself as a collaborator on this appointment?")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointments/unclaim/${params.id}`, {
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

        if (!confirm("Are you sure you want to mark this appointment as complete? This action cannot be undone.")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointment/complete/${params.id}`, {
            method: "PUT",
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Failed to mark appointment as complete:", response.statusText);
            alert("Failed to mark appointment as complete: " + response.statusText);
            return;
        }

        if (data) {
            console.log("Successfully marked appointment as complete");
            alert("Successfully marked appointment as complete");
        }

    }

    const { data, error, isLoading, mutate } = useSWR(`/v1/appointments/${params.id}`, fetcher);

    useEffect(() => {

        if (data === undefined) return;

        setLatitude(data?.location.coordinates[1]);
        setLongitude(data?.location.coordinates[0]);
        setDate(dayjs(data?.appointmentInformation?.appointmentScheduledDate));
        setNotes(data?.appointmentInformation?.appointmentNotes);

    }, [data])

    if (error) {
        return <ErrorSubPage message="Failed to load appointment data. Please try again later." />;
    }

    return (
        <>
        { typeof(id) !== "undefined" || !params.hasOwnProperty("id") || isLoading ? 
        <Loading /> : 
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Appointment Details for ID: {params.id}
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
                    Completed At: {data?.appointmentInformation?.completedAt ? new Date(data.appointmentInformation.completedAt).toLocaleString() : "N/A"}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Appointment Status and Tracking</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <Grid item>
                                <Tracking mutate={mutate} isAppointment={true} entityId={data?._id} trackingAPI={`${constants.BACKEND_SERVER}/v1/entities/appointment/tracking/push/${data?._id}`} trackingData={data["appointmentInformation"]["appointmentSteps"]}/>
                            </Grid>
                            <Grid item>
                                
                            </Grid>
                        </Grid>           
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Appointment Location</Typography>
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
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }} >
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Collaborators</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Collaborators collaborators={data?.appointmentInformation.collaborators}/>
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
                                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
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
                                    If the appointment has been completed, you can mark it as complete here.
                                </Typography>
                                {
                                    data?.appointmentInformation?.completed ?
                                    <Button variant="contained" color="success" disabled>
                                        Appointment Completed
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
                        <Typography variant="h6">Edit Appointment</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <Typography variant="body1" sx={{ marginBottom: "1rem"}}>
                                You can edit appointment related parameters here.
                            </Typography>
                        </Grid>
                        <Grid container direction="column" sx={{ marginBottom: "0.3rem" }}>
                            <Typography variant="body1" sx={{ fontWeight: "bolder" }}>
                                You can write down your notes regarding the appointment here.
                            </Typography>                            
                        </Grid>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <TextField label="Appointment Notes" variant="outlined" fullWidth value={notes} onChange={(e) => setNotes(e.target.value)} />
                        </Grid>
                        <Grid container direction="column" sx={{ marginBottom: "0.3rem" }}>
                            <Typography variant="body1" sx={{ fontWeight: "bolder" }}>
                                You can schedule the appointment here.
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
                            <Button variant="contained" color="primary" onClick={updateAppointment}>Submit Changes</Button>
                        </Grid>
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
                            Additional details about the appointment will go here.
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

export default Appointment;