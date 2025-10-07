import { Grid } from "@mui/material";
import DashboardButton from "../components/DashboardButton";

import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';

function Schedule() {

    return (
        <Grid container direction="column" sx={{ padding: "1rem", width: "100%" }}>
            <Grid container direction="row" spacing={2} sx={{ width: "100%" }}>
                <Grid size={{ "lg": 4, "md": 6, "sm": 12, "xs": 12 }}>
                    <DashboardButton label="Schedule Manager" 
                                        navigateTo="/schedule/manage"
                                        Icon={CalendarMonthRoundedIcon} />
                </Grid>
                <Grid size={{ "lg": 4, "md": 6, "sm": 12, "xs": 12 }}>
                    <DashboardButton label="Schedule Viewer" 
                                        navigateTo="/schedule/view" 
                                        Icon={CalendarMonthRoundedIcon} />
                </Grid>
                <Grid size={{ "lg": 4, "md": 6, "sm": 12, "xs": 12 }}>
                    <DashboardButton label="Coordinator AI" 
                                        navigateTo="/coming-soon" 
                                        Icon={CalendarMonthRoundedIcon} />
                </Grid>
            </Grid>
        </Grid>
    );

};

export default Schedule;

