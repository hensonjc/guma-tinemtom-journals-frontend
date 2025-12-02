import { Grid, Typography, Button } from '@mui/material';
import { useState, useEffect } from "react";

import DashboardDataGrid from '../../components/DashboardDataGrid';
import InteractiveMap from '../../components/InteractiveMap';
import SearchBar from '../../components/SearchBar';

import constants from '../../utils/constants';

function OutreachOrchestration() {

    const [ receiverData, setReceiverData ] = useState(null);
    const [ selectedRows, setSelectedRows ] = useState([]);
    const [ coordinates, setCoordinates ] = useState([]);
    const [ search, setSearch ] = useState("");

    useEffect(() => {

        setCoordinates([]);

        for (const i of selectedRows.entries()) {
           const location = i[1]?.location?.coordinates;
           if (!location) continue;
           const longitude = location[1] || null;
           const latitude = location[0] || null;
           setCoordinates((prev) => [...prev, [ longitude, latitude ]]);
        }

    }, [selectedRows])

    const columns = [
        { field: '_id', headerName: 'ID', width: 250 },
        { field: 'name', headerName: 'Name', width: 150 },
        { field: 'outreachStatus', headerName: 'Status', width: 150 },
        { field: 'location.coordinates[0]', headerName: 'Longitude', width: 150, renderCell: (params) => {
            const { location } = params.row;
            return location ? location.coordinates[0] : '';
        }},
        { field: 'location.coordinates[1]', headerName: 'Latitude', width: 150, renderCell: (params) => {
            const { location } = params.row;
            return location ? location.coordinates[1] : '';
        }},
        { field: 'outreachInformation.createdAt', headerName: 'Created At', width: 150 },
        { field: 'updatedAt', headerName: 'Updated At', width: 150 }
    ];

    const cachingRows = function () {

        

    }

    const fetchOutreach = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            return data?.entities

        } catch (error) {

            console.error("Error fetching entities:", error);
            return [];
        }

    };

    const fetchOutreachWithSearch = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach?search=${search}`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            return data?.entities

        } catch (error) {

            console.error("Error fetching entities:", error);
            return [];
        }

    };

    const onSubmitHandler = async () => {

        // go through each row in selectedRow and turn into object with entity field

        try {

            const entityList = [];

            selectedRows.forEach((row, id) => {

                entityList.push({
                    entity: row?._id || id,
                    name: row?.name || "Entity"
                });

            });

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/outreachSession/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: "include",
                body: JSON.stringify({ entityList }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log("Outreach session created successfully:", result);
            alert("Outreach session created successfully.");

        } catch (error) {

            console.error("Error creating outreach session:", error);

        }

    };

    return (
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Outreach Orchestration
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs:12 }}>
                <Typography variant="body1" sx={{marginBottom: "1rem"}}>
                    Select the following entities with outreach enabled below.
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                <SearchBar receiverFn={(searchTerm) => setSearch(searchTerm)} />
            </Grid>
            <Grid sx={{ width: "100%" }}>
                    <DashboardDataGrid rowSelection={true} rowSelectionModel={selectedRows} receiverRowSelectionFn={(data) => setSelectedRows(data)} checkboxSelection={true} columns={columns} receiverFn={(params) => setReceiverData(params)} 
                    fetcherLink={`/v1/entities/outreach/${search ? search : null}`} fetcherFn={search ? fetchOutreachWithSearch : fetchOutreach} 
                    />              
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12}} sx={{ marginBottom: "1rem" }}>
                    <InteractiveMap fullSize={false} coordinates={[...coordinates]} />
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12}}>
                <Button variant="contained" color="primary" onClick={onSubmitHandler} disabled={selectedRows.length === 0}>
                    Create Outreach Session
                </Button>
            </Grid>
        </Grid>
    );

};

export default OutreachOrchestration;