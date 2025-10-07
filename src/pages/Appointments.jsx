import { Grid, Typography } from "@mui/material";
import DashboardButton from "../components/DashboardButton";
import ChartGauge from "../components/ChartGauge";
import ChartBar from "../components/ChartBar";

import GroupRoundedIcon from '@mui/icons-material/GroupsRounded';

function Appointments() {
  return (
    <Grid container direction="column" sx={{ padding: "1rem", width: "100%" }} rowGap={5}>
        <Grid container direction="row" spacing={2} sx={{ width: "100%" }}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Appointment Manager" 
                              navigateTo="/appointments/manage"
                              Icon={GroupRoundedIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="My Appointments" 
                              navigateTo="/appointments/my"
                              Icon={GroupRoundedIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Coordinator AI" 
                              navigateTo="/coming-soon"
                              Icon={GroupRoundedIcon} />
            </Grid>
        </Grid>
    </Grid>
  );
}

export default Appointments;