import { Grid, Typography, Accordion, AccordionSummary, AccordionDetails, Button, TextField, Checkbox } from '@mui/material';
import { useState } from "react";
import { useParams } from 'react-router';
import useSWR from 'swr';

import constants from '../../utils/constants';

import useNavigationData from '../../utils/useNavigationData';
import InteractiveMap from '../../components/InteractiveMap';
import TagsManager from '../../components/TagsManager';
import Notes from '../../components/Notes';

import ErrorSubPage from './ErrorSubPage';
import Loading from './Loading';

function Entity() {

    const params = useParams();

    const [latitude, setLatitude] = useState(0);
    const [longitude, setLongitude] = useState(0);

    const [navigate, _] = useNavigationData();


    // editing fields
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [district, setDistrict] = useState("");
    const [city, setCity] = useState("");
    const [region, setRegion] = useState("");
    const [country, setCountry] = useState("");
    const [zipCode, setZipCode] = useState("");
    const [notes, setNotes] = useState([]);

    const [toSendMailTo, setToSendMailTo] = useState(false);
    const [alreadySentMail, setAlreadySentMail] = useState(false);

    const fetcher = async () => {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/${params.id}`, { credentials: "include" });

            if (!response.ok) {
                console.error("Fetching appointment data for ID:", params.id);
                throw new Error(`HTTP error! status: ${response.status}`);
            }
    
            const data = await response.json();

            setLatitude(data.entity.location.coordinates[1]);
            setLongitude(data.entity.location.coordinates[0]);

            setName(data.entity.name || "");
            setAddress(data.entity.address || "");
            setDistrict(data.entity.district || "");
            setCity(data.entity.city || "");
            setRegion(data.entity.region || "");
            setCountry(data.entity.country || "");
            setZipCode(data.entity.zipCode || "");
            setToSendMailTo(data.entity?.toSendMailTo || false);
            setAlreadySentMail(data.entity?.alreadySentMail || false);
            setNotes(data.entity?.notes || []);

            return data.entity;
        
        }
    
    const createOutreach = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/enable/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!response.ok) {
            console.error("Error creating outreach for entity:", response.statusText);
            throw new Error(`HTTP error! status: ${response.status}`);
        };

        const data = await response.json();

        if (data) {
            console.log("Outreach created successfully:", data);
            alert("Outreach created successfully.");
        }

    };

    const createAppointment = async () => {
        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointment/enable/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!response.ok) {
            console.error("Error creating appointment for entity:", response.statusText);
            throw new Error(`HTTP error! status: ${response.status}`);
        };

        const data = await response.json();

        if (data) {
            console.log("Appointment created successfully:", data);
            alert("Appointment created successfully.");
        }

    };

    const toggleToSendMailTo = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/toggleToSendMailTo/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!response.ok) {
            console.error("Error toggling toSendMailTo for entity:", response.statusText);
            throw new Error(`HTTP error! status: ${response.status}`);
        };

        const data = await response.json();

        if (data) {
            console.log("toSendMailTo toggled successfully:", data);
            setToSendMailTo(data.entity.toSendMailTo);
        }

    };

    const toggleAlreadySentMail = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/toggleAlreadySentMail/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!response.ok) {
            console.error("Error toggling alreadySentMail for entity:", response.statusText);
            throw new Error(`HTTP error! status: ${response.status}`);
        };

        const data = await response.json();

        if (data) {
            console.log("alreadySentMail toggled successfully:", data);
            setAlreadySentMail(data.entity.alreadySentMail);
        }

    };

    const submitEdits = async () => {

        if (!confirm("Are you sure you want to submit these changes?")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/update/${params.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({
                name,
                address,
                district,
                city,
                region,
                country,
                zipCode
            })
        });

        if (!response.ok) {
            console.error("Error updating entity:", response.statusText);
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const updatedData = await response.json();

        if (updatedData) {
            console.log("Entity updated successfully:", updatedData);
            alert("Entity updated successfully.");
        }

    }
    
    const { data, isLoading, error } = useSWR(`/v1/appointments/${params.id}`, fetcher);

    if (error) {
        return <ErrorSubPage message="Failed to load entity data. Please try again later." />;
    }

    console.log(data);

    return (
        <>
        { !params.hasOwnProperty("id") || isLoading ? 
        <Loading /> : 
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Entity Details for ID: {params.id}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Name: {data?.name || "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Date: {data?.createdAt ? new Date(data.createdAt).toLocaleString() : "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Type: {data?.type || "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Status: {data?.status || "N/A"}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Entity Status and Tracking</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column">
                            <Grid item size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                                <Typography variant="body1">Outreach Status: {data?.outreachInformation?.outreachStageInProgress ? "In Progress" : "Not Started"}</Typography>
                            </Grid>
                            <Grid item size={{ lg: 9, md: 9, sm: 6, xs: 6 }}>
                                {
                                    data?.outreachInformation?.outreachStageInProgress && <Button variant="outlined" onClick={() => navigate(`/outreach/manage/${params.id}`)}>View Outreach</Button>
                                }
                            </Grid>
                        </Grid>
                        <Grid container direction="column">
                            <Grid item size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                                <Typography variant="body1">Appointment Status: {data?.appointmentInformation?.appointmentStageInProgress ? "In Progress" : "Not Started"}</Typography>
                            </Grid>
                            <Grid item size={{ lg: 9, md: 9, sm: 6, xs: 6 }}>
                                {
                                    data?.appointmentInformation?.appointmentStageInProgress && <Button variant="outlined" onClick={() => navigate(`/appointments/manage/${params.id}`)}>View Appointment</Button>
                                }
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Entity Location</Typography>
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
                        <Typography variant="h6">Actions</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column">
                            <Grid item xs={6}>
                                <Typography variant="body1">If this entity is ready to participate in an outreach, you can create an outreach account below.</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                {
                                    <Button variant="outlined" disabled={data?.outreachInformation?.outreachStageInProgress} onClick={createOutreach}>
                                        {
                                            data?.outreachInformation?.outreachStageInProgress ? "Already Exists" : "Create Outreach"
                                        }
                                    </Button>
                                }
                            </Grid>
                            <Grid item xs={6} sx={{ marginTop: "1rem" }}>
                                <Typography variant="body1">If the entity is ready to be scheduled for a survey, you can create an appointment below.</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                {
                                    <Button variant="outlined" disabled={data?.appointmentInformation?.appointmentStageInProgress} onClick={createAppointment}>
                                        {
                                            data?.appointmentInformation?.appointmentStageInProgress ? "Already Exists" : "Create Appointment"
                                        }
                                    </Button>
                                }
                            </Grid>
                            <Grid item xs={6} sx={{ marginTop: "1rem" }}>
                                <Typography variant="body1">If the entity is finished, you can mark it as completed below.</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                {
                                    <Button variant="outlined" disabled={data?.status === "Completed"} onClick={async () => {
                                        if (!confirm("Are you sure you want to mark this entity as completed? This action cannot be undone.")) {
                                            return;
                                        }
                                        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/complete/${params.id}`, {
                                            method: 'PUT',
                                            headers: {
                                                'Content-Type': 'application/json',
                                            },
                                            credentials: 'include'
                                        });
                                
                                        if (!response.ok) {
                                            console.error("Error marking entity as complete:", response.statusText);
                                            alert("Error marking entity as complete: " + response.statusText);
                                            return;
                                        };
                                
                                        const data = await response.json();
                                
                                        if (data) {
                                            console.log("Entity marked as complete successfully:", data);
                                            alert("Entity marked as complete successfully.");
                                        }
                                    }}>
                                        {
                                            data?.status === "Completed" ? "Already Completed" : "Mark as Completed"
                                        }
                                    </Button>
                                }
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
             </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Edit Entity</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column">
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <TextField
                                    label="Name"
                                    value={name}
                                    fullWidth
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </Grid>
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <TextField
                                    label="Address"
                                    value={address}
                                    fullWidth
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </Grid>
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <TextField
                                    label="District"
                                    value={district}
                                    fullWidth
                                    onChange={(e) => setDistrict(e.target.value)}
                                />
                            </Grid>
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <TextField
                                    label="City"
                                    value={city}
                                    fullWidth
                                    onChange={(e) => setCity(e.target.value)}
                                />
                            </Grid>
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <TextField
                                    label="Region"
                                    value={region}
                                    fullWidth
                                    onChange={(e) => setRegion(e.target.value)}
                                />
                            </Grid>
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <TextField
                                    label="Country"
                                    value={country}
                                    fullWidth
                                    onChange={(e) => setCountry(e.target.value)}
                                />
                            </Grid>
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <TextField
                                    label="Zip Code"
                                    type="number"
                                    value={zipCode}
                                    fullWidth
                                    onChange={(e) => setZipCode(e.target.value)}
                                />
                            </Grid>
                            <Grid item size={{ lg: 6, md: 6, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                                <Button variant="contained" color="primary" onClick={submitEdits}>
                                    Save Changes
                                </Button>
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
             </Grid>
             <Grid container size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}} >
                    
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Mailing Status</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}} direction="column">
                            <Grid item xs={6}>
                                <Checkbox checked={toSendMailTo} onChange={toggleToSendMailTo} />
                                <Typography variant="body1" display="inline">Label Entity as To Send Mail To</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Checkbox checked={alreadySentMail} onChange={toggleAlreadySentMail} />
                                <Typography variant="body1" display="inline">Label Entity as Already Sent Mail</Typography>
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
             </Grid>
             <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}} >
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Notes</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}} direction="column">
                                <Notes notes={notes} />
                        </Grid>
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

export default Entity;
