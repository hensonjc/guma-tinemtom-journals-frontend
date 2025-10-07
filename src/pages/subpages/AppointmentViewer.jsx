import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";
import { useState } from "react";

function AppointmentViewer() {

    const [navigate, _] = useNavigationData();
    const [data, setData] = useState({});

    const columns = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'scheduledDate', headerName: 'Scheduled Date', width: 150 },
        { field: 'address', headerName: 'Address', width: 150 },
        { field: 'longitude', headerName: 'Longitude', width: 150 },
        { field: 'latitude', headerName: 'Latitude', width: 150 },
        { field: 'status', headerName: 'Status', width: 150 },
        { field: 'actions', headerName: 'Actions', width: 200, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => console.log("View", params.row)}>View</Button>
                <Button onClick={() => console.log("Delete", params.row)}>Delete</Button>
            </ButtonGroup>
        ) }
    ];

    const rows = [
        { id: 1, scheduledDate: '2023-10-01', address: '123 Main St', longitude: '-84.3880', latitude: '33.7490', status: 'Scheduled' },
        { id: 2, scheduledDate: '2023-10-02', address: '456 Elm St', longitude: '-84.3881', latitude: '33.7491', status: 'Completed' },
        { id: 3, scheduledDate: '2023-10-03', address: '789 Oak St', longitude: '-84.3882', latitude: '33.7492', status: 'Cancelled' },
        { id: 4, scheduledDate: '2023-10-04', address: '101 Pine St', longitude: '-84.3883', latitude: '33.7493', status: 'Scheduled' },
    ];

    return (

        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Appointments Viewer
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={() => navigate("/")}>Add New Appointment</Button>
                </ButtonGroup>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} rows={rows} columns={columns} checkboxSelection={false} receiverFn={(params) => setData(params)} />
            </Grid>
        </Grid>

    );
}

export default AppointmentViewer;