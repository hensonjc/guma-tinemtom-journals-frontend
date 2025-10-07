import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";
import { useState } from "react";

import constants from "../../utils/constants";

function ScheduleManager() {

    const [navigate, _] = useNavigationData();
    const [data, setData] = useState({});

    const columns = [
        { field: 'startTime', headerName: 'Start Time', width: 300, renderCell: (params) => {
            const date = new Date(params.row?.startTime);
            return date.toLocaleString();
        }},
        { field: 'endTime', headerName: 'End Time', width: 300, renderCell: (params) => {
            const date = new Date(params.row?.endTime);
            return date.toLocaleString();
        }},
        { field: 'expired', headerName: 'Expired', width: 150, renderCell: (params) => {
            const isExpired = new Date(params.row?.endTime) < new Date();
            return isExpired ? "Yes" : "No";
        }},
        { field: 'actions', headerName: 'Actions', width: 200, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => deleteSchedule(params.row?.startTime, params.row?.endTime)}>Delete</Button>
            </ButtonGroup>
        )}
    ];

    const deleteSchedule = async (startTime, endTime) => {

        if (!confirm(`Are you sure you want to delete the schedule from ${new Date(startTime).toLocaleString()} to ${new Date(endTime).toLocaleString()}?`)) {
            return;
        }

        try {
            const response = await fetch(`${constants.BACKEND_SERVER}/v1/account/me/schedule/delete`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ startTime, endTime })
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log("Schedule deleted successfully:", data);
        } catch (error) {
            console.error("Error deleting schedule:", error);
        }
    };

    const fetchSchedule = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/account/me`, {
                credentials: 'include' // Include credentials to send cookies
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            return data?.account?.availabilityList

        } catch (error) {

            console.error("Error fetching you:", error);
            return [];
        }

    };

    console.log(data);

    return (

        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Schedule Manager
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={() => navigate("/schedule/manage/add")}>Add Availability</Button>
                </ButtonGroup>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} 
                fetcherLink={"/schedule"} fetcherFn={fetchSchedule} />
            </Grid>
        </Grid>

    );
};

export default ScheduleManager;