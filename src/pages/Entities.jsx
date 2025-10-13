import { Grid, Typography } from "@mui/material";
import DashboardButton from "../components/DashboardButton";
import ChartGauge from "../components/ChartGauge";
import ChartBar from "../components/ChartBar";

import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';

function Entities() {
  return (
    <Grid container direction="column" sx={{ padding: "1rem", width: "100%" }} rowGap={5}>
        <Grid container direction="row" spacing={2} sx={{ width: "100%" }}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Entities Manager" 
                              navigateTo="/entities/manage" 
                              Icon={EmojiPeopleIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Entities Search" 
                              navigateTo="/entities/search" 
                              Icon={EmojiPeopleIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Entity Tools" 
                              navigateTo="/coming-soon" 
                              Icon={EmojiPeopleIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Coordinator AI" 
                              navigateTo="/coming-soon" 
                              Icon={EmojiPeopleIcon} />
            </Grid>
        </Grid>
        {/* <Grid container directiton="row" spacing={2} sx={{ width: "100%" }}>
          <Grid size={{ lg: 4, md: 4, sm: 12, xs: 12 }}>
            <ChartGauge />
          </Grid>
          <Grid size={{ lg: 8, md: 8, sm: 12, xs: 12 }}>
            <Grid container direction="column" sx={{ width: "100%", height: "100%" }}>
              <Grid>
                <Typography variant="h5" sx={{ textAlign: "center", marginBottom: "1rem" }}>
                  Appointment Statistics
                </Typography>
              </Grid>
              <Grid>
                <ChartBar />
              </Grid>
            </Grid>
            
          </Grid>
        </Grid> */}
    </Grid>
  );
}

export default Entities;