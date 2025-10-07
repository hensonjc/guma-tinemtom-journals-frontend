import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";
import { useState } from "react";

import constants from "../../utils/constants";

function AppointmentManager() {

    const [navigate, _] = useNavigationData();
    const [data, setData] = useState({});

    const columns = [
        { field: '_id', headerName: 'ID', width: 300 },
        { field: 'appointmentScheduledDate', headerName: 'Scheduled Date', width: 150, renderCell: (params) => {
            const hasDate = params.row?.appointmentScheduledDate;
            return hasDate ? new Date(hasDate).toLocaleString() : 'Not set';
        }},
        { field: 'address', headerName: 'Address', width: 150 },
        { field: 'actions', headerName: 'Actions', width: 250, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => navigate(`/appointments/manage/${params.row._id}`)}>View</Button>
                <Button onClick={() => onDeleteData(params.row._id)}>Delete</Button>
            </ButtonGroup>
        ) }
    ];


    const fetchAppointments = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointments`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            console.log("Fetched appointments:", data);

            return data?.entities

        } catch (error) {
            console.error("Error fetching entities:", error);
            return [];
        }

    }

    const onDeleteData = async (id) => {

        try {
            if (confirm(`Are you sure you want to delete this appointment with ID ${id}?`)) {
                const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointment/delete/${id}`, {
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
    }

    return (

        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Appointments Manager
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={() => navigate("/appointments/manage/add")}>Add Appointment</Button>
                </ButtonGroup>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} 
                    fetcherLink={"/v1/entities/appointments"} fetcherFn={fetchAppointments} />
            </Grid>
        </Grid>

    );
}

export default AppointmentManager;