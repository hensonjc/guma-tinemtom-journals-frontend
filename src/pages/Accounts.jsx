import { Grid } from "@mui/material";
import DashboardButton from "../components/DashboardButton";

import PortraitRoundedIcon from '@mui/icons-material/PortraitRounded';

function Accounts() {
  return (
    <Grid container direction="column" sx={{ padding: "1rem", width: "100%" }} rowGap={5}>
        <Grid container direction="row" spacing={2} sx={{ width: "100%" }}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Accounts Manager" navigateTo="/accounts/manage" Icon={PortraitRoundedIcon} />
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
            <DashboardButton label="Account Settings" navigateTo="/settings" Icon={PortraitRoundedIcon} />
            </Grid>
        </Grid>
    </Grid>
  );
}

export default Accounts;