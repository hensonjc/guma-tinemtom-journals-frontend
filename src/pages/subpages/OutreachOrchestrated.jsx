import { Grid, Typography, Accordion, AccordionSummary, AccordionDetails, Button } from '@mui/material';
import { useParams } from 'react-router';
import { useState, useEffect } from "react";
import useSWR from 'swr';

import InteractiveMap from '../../components/InteractiveMap';
import Collaborators from '../../components/Collaborators';
import ErrorSubPage from './ErrorSubPage';

import constants from '../../utils/constants';

import { DataGrid } from '@mui/x-data-grid';

import useNavigationData from '../../utils/useNavigationData';
import Loading from './Loading';

function OutreachOrchestrated() {

    const params = useParams();
    const [latitude, setLatitude] = useState(13.39);
    const [longitude, setLongitude] = useState(144.71);
    const [navigate, _] = useNavigationData();
    const [rows, setRows] = useState([]);
    const [locations, setLocations] = useState([]);

    const [isCollaboratorOnThisAppointment, setIsCollaboratorOnThisAppointment] = useState(false);

    const fetcher = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/outreachSession/${params.id}`, { credentials: "include" });

        if (!response.ok) {
            console.error("Fetching appointment data for ID:", id || params.id);
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

                // temporarily putting this here. need to refactor later.
        setIsCollaboratorOnThisAppointment(data.isCollaboratorForAppointment);

        // setLatitude(data.entity.location.coordinates[1]);
        // setLongitude(data.entity.location.coordinates[0]);

        return data.outreachSession;
    
    }

    const { data, isLoading, error, mutate } = useSWR(`/v1/entities/${params.id}`, fetcher);
    
    useEffect(() => {

        if (data) {

            const formattedRows = data.entityList.map((entity) => ({
                ...entity
            }));

            setRows(formattedRows);
        }

    }, [data])

    useEffect(() => {

        if (rows.length === 0) return;

        const entityFetcher = async () => {

            const locationArr = [];

            for (const entity of rows) {

                const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/${entity.entity}`, { credentials: "include" });

                if (!response.ok) {
                    console.error("Fetching entity data for ID:", entity.entity);
                };

                const data = await response.json();

                if (data) {
                    locationArr.push({
                        id: entity.entity,
                        name: data.entity.name,
                        coordinates: data.entity.location.coordinates
                    })
                }

            }

            setLocations(locationArr);

        }

        entityFetcher();


    }, [rows]);

    const locationsOnly = locations.map(location => [location.coordinates[1], location.coordinates[0]]);
    const markedLocations = locations.map(location => ({
        position: [location.coordinates[1], location.coordinates[0]],
        popupText: location.name
    }));

    const unbecomeCollaborator = async () => {
        if (!confirm("Are you sure you want to remove yourself as a collaborator on this appointment?")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/outreachSession/${params.id}/unclaim`, {
            method: "PUT",
            credentials: "include"
        });

        const data = await response.json();
        
        if (data) {
            console.log("Successfully removed as collaborator");
            mutate();
            alert("Successfully removed as a collaborator");
        }


    }

    const becomeCollaborator = async () => {

        if (!confirm("Are you sure you want to collaborate on this outreach?")) {

            return;

        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/outreachSession/${params.id}/claim`, {
            method: "PUT",
            credentials: "include"
        });

        const data = response.json();

        console.log(data);

        if (data) {
            console.log("Claimed outreach successfully.");
            mutate();
            alert("Claimed outreach successfully.");
        }

    }

    const markAsComplete = async () => {
        if (!confirm("Are you sure you want to mark this outreach as complete? This action cannot be undone.")) {
            return;
        }
        const response = await fetch(`${constants.BACKEND_SERVER}/v1/outreachSession/${params.id}/complete`, {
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
            console.log("Marked outreach as complete successfully.");
            mutate();
            alert("Marked outreach as complete successfully.");
        }

    }

    const markToStart = async () => {
        if (!confirm("Are you sure you want to mark this outreach as started?")) {
            return;
        }
        const response = await fetch(`${constants.BACKEND_SERVER}/v1/outreachSession/${params.id}/start`, {
            method: "PUT",
            credentials: "include"
        });
        const data = await response.json();

        if (!response.ok) {
            console.error("Failed to mark outreach as started:", response.statusText);
            alert("Failed to mark outreach as started: " + response.statusText);
            return;
        }

        if (data) {
            console.log("Marked outreach as started successfully.");
            mutate();
            alert("Marked outreach as started successfully.");
        }

    }

    if (error) {
        return <ErrorSubPage message="Failed to load outreach session data. Please try again later." />;
    }

    return (
        <>
        { !params.hasOwnProperty("id") || isLoading ? 
        <Loading /> : 
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Outreach Session Details for ID: {params.id}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Timestamp Started: {data?.timestampStarted ? new Date(data?.timestampStarted).toLocaleString() : "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Timestamp Completed: {data?.timestampCompleted ? new Date(data?.timestampCompleted).toLocaleString() : "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Created At: {data?.createdAt ? new Date(data?.createdAt).toLocaleString() : "N/A"}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Updated At: {data?.updatedAt ? new Date(data?.updatedAt).toLocaleString() : "N/A"}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Actions</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Grid container direction="column" sx={{ marginBottom: "1rem" }}>
                            <Grid item>
                                <Typography variant="body1" sx={{ marginTop: "1rem", marginBottom: "1rem"}}>
                                    Once you are ready to begin with the outreach, you can mark to start.
                                </Typography>
                                <Button variant="contained" color="primary" onClick={markToStart} sx={{ marginRight: "1rem" }} disabled={data?.completed || data?.timestampStarted !== null}>
                                    Mark to Start
                                </Button>
                                <Typography variant="body1" sx={{ marginTop: "1rem", marginBottom: "1rem"}}>
                                    Once you are finished with the outreach, you can mark as complete.
                                </Typography>
                                <Button variant="contained" color="success" onClick={markAsComplete} disabled={data?.completed || data?.timestampStarted === null}>
                                    Mark as Complete
                                </Button>
                            </Grid>
                        </Grid>
                    </AccordionDetails>
                </Accordion>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}}>
                <Accordion>
                    <AccordionSummary>
                        <Typography variant="h6">Outreach List</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <DataGrid
                            rows={rows}
                            rowSelection={false}
                            checkboxSelection={false}
                            getRowId={(row) => row.entity}
                            columns={[
                                { field: 'entity', headerName: 'ID', width: 250 },
                                { field: 'name', headerName: 'Name', width: 150 },
                                { field: 'completed', headerName: 'Completed', width: 110 },
                                { field: 'actions', headerName: 'Actions', width: 300, renderCell: (params) => (
                                    <Button variant="contained" color="primary" onClick={() => navigate(`/outreach/manage/${params.row.entity}`)}>
                                        View
                                    </Button>
                                )}
                            ]}
                            pageSize={5}
                            rowsPerPageOptions={[5]}
                            autoHeight
                        />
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
                                <InteractiveMap center={[latitude, longitude]} coordinates={locationsOnly} markers={markedLocations}/>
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
                        <Collaborators collaborators={data?.collaborators}/>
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
                            Additional details about the appointment will go here.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
             </Grid>
             <Grid container size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem"}} >
                    
            </Grid>
        </Grid>
        }
        </>

    );

};

export default OutreachOrchestrated;