import { Grid, Typography } from '@mui/material';

import MeasuringDashboard from '../../components/MeasuringDashboard';

function Dashboard() {

    return (
        <Grid container sx={{ marginBottom: "1rem" }} direction="column">
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Dashboard
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    Here is the dashboard you've created. Also available in your homepage.
                </Typography>
            </Grid>
            <Grid item>
                <MeasuringDashboard />
            </Grid>
        </Grid>
    );
};

export default Dashboard;