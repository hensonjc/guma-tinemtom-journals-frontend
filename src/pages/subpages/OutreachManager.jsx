import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";
import { useState } from "react";

import constants from "../../utils/constants";

function OutreachManager() {

    const [navigate, _] = useNavigationData();
    const [data, setData] = useState({});

    // change alert to native UI at a later time.
    const onDeleteData = async (id) => {
        try {
            if (confirm(`Are you sure you want to delete this outreach with ID ${id}?`)) {
                const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/delete/${id}`, {
                    method: 'PUT',
                    credentials: "include"
                });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            }
        } catch (error) {
            console.error("Error deleting entity:", error);
        }
    };

    const columns = [
        { field: '_id', headerName: 'ID', width: 90 },
        { field: 'outreachScheduledDate', headerName: 'Scheduled Date', width: 150 },
        { field: 'outreachStatus', headerName: 'Status', width: 150 },
        { field: 'actions', headerName: 'Actions', width: 250, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => navigate(`/outreach/manage/${params.row._id}`)}>View</Button>
                <Button onClick={() => onDeleteData(params.row._id)}>Delete</Button>
            </ButtonGroup>
        ) },
        { field: 'outreachInformation.createdAt', headerName: 'Created At', width: 150 },
        { field: 'updatedAt', headerName: 'Updated At', width: 150 }
    ];

    const fetchOutreach = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            console.log(data);

            return data?.entities

        } catch (error) {

            console.error("Error fetching entities:", error);
            return [];
        }

    }

    return (

        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Outreach Manager
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={() => navigate("/outreach/manage/add")}>Add Outreach</Button>
                </ButtonGroup>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} 
                    fetcherLink={"/v1/entities/outreach"} fetcherFn={fetchOutreach} />
            </Grid>
        </Grid>

    );

};

export default OutreachManager;