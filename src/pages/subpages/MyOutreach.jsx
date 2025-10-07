import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";
import { useState } from "react";

import constants from "../../utils/constants";

function MyOutreach() {

    const [navigate, _] = useNavigationData();
    const [data, setData] = useState({});

    const columns = [
        { field: '_id', headerName: 'ID', width: 150 },
        { field: 'name', headerName: 'Name', width: 150 },
        { field: 'address', headerName: 'Address', width: 150 },
        { field: 'country', headerName: 'Country', width: 150 },
        { field: 'district', headerName: 'District', width: 150 },
        { field: 'status', headerName: 'Status', width: 150 },
        { field: 'actions', headerName: 'Actions', width: 250, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => navigate(`/outreach/manage/${params.row._id}`)}>View</Button>
            </ButtonGroup>
        ) },
        { field: 'createdAt', headerName: 'Created At', width: 150 },
        { field: 'updatedAt', headerName: 'Updated At', width: 150 },
    ];

    const fetchClaimedOutreach = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/claimed`, 
                { credentials: "include", method: "GET" });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            console.log(data);

            return data?.outreach

        } catch (error) {
            console.error("Error fetching entities:", error);
            return [];
        }

    }

    const fetchAvailableOutreach = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/outreach/available`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            return data?.outreach

        } catch (error) {
            console.error("Error fetching entities:", error);
            return [];
        }

    }

    const onDeleteData = async (id) => {
        try {
            if (confirm(`Are you sure you want to delete this entity with ID ${id}?`)) {
                const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/delete/${id}`, {
                    method: 'DELETE',
                    credentials: "include"
                });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            }
        } catch (error) {
            console.error("Error deleting entity:", error);
        }
    }

    return (

        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    My Outreach
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                    Claimed Outreach
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    These are outreaches you have claimed to participate in.
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%", marginBottom: "1rem" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} fetcherLink={`${constants.BACKEND_SERVER}/v1/entities/outreach/claimed`} 
                    fetcherFn={fetchClaimedOutreach} refreshInterval={10000} />
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                    Available Outreach
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    These are outreaches that are available to you based on your schedule.
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} fetcherLink={`${constants.BACKEND_SERVER}/v1/entities/outreach/available`} 
                    fetcherFn={fetchAvailableOutreach} />
            </Grid>
        </Grid>

    );

};

export default MyOutreach;