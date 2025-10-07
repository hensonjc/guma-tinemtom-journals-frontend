import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";

function ScheduleViewer() {

    const columns = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'username', headerName: 'Username', width: 150 },
        { field: 'date', headerName: 'Date', width: 150 },
        { field: 'timeStart', headerName: 'Start Time', width: 150 },
        { field: 'timeEnd', headerName: 'End Time', width: 150 },
    ];

    return (

        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Schedule Viewer
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button>Search</Button>
                </ButtonGroup>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} rows={rows} columns={columns} receiverFn={(params) => console.log(params)} />
            </Grid>
        </Grid>

    );

};

export default ScheduleViewer;