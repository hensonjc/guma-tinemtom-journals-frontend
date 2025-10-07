import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";
import { useState } from "react";

import constants from "../../utils/constants";

function EntitiesManager() {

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
                <Button onClick={() => navigate(`/entities/manage/${params.row._id}`)}>View</Button>
                <Button onClick={async () => onDeleteData(params.row._id)}>Delete</Button>
            </ButtonGroup>
        ) },
        { field: 'createdAt', headerName: 'Created At', width: 150 },
        { field: 'updatedAt', headerName: 'Updated At', width: 150 },
    ];

    const fetchEntities = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            return data?.entities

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
                    Entities Manager
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={() => navigate("/entities/manage/add")}>Add Entity</Button>
                    <Button onClick={() => navigate("/entities/manage/mass-add")}>Mass Add Entities</Button>
                </ButtonGroup>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} fetcherLink={`${constants.BACKEND_SERVER}/v1/entities`} 
                    fetcherFn={fetchEntities} />
            </Grid>
        </Grid>

    );

};

export default EntitiesManager;
