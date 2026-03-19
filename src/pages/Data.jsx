import { Grid } from "@mui/material";
import DashboardButton from "../components/DashboardButton";

import DataObjectIcon from '@mui/icons-material/DataObject';

function Data() {
    
    return (<Grid container direction="column" sx={{ padding: "1rem", width: "100%" }} rowGap={5}>
        <Grid container direction="row" spacing={2} sx={{ width: "100%" }}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Data Exporter" 
                              navigateTo="/data/exporter"
                              Icon={DataObjectIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Dashboard Creator" 
                              navigateTo="/data/creator"
                              Icon={DataObjectIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Dashboard" 
                              navigateTo="/data/dashboard"
                              Icon={DataObjectIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Heatmap Viewer" 
                              navigateTo="/data/heatmap"
                              Icon={DataObjectIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Quick Analytics" 
                              navigateTo="/data/quick-analytics"
                              Icon={DataObjectIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="User Analytics" 
                              navigateTo="/data/user-analytics"
                              Icon={DataObjectIcon} />
            </Grid>
        </Grid>
    </Grid>);
};

export default Data;