import { Grid, Typography, Button } from "@mui/material";

import useNavigationData from "../utils/useNavigationData";

function ComingSoon() {

    const [navigate, _] = useNavigationData();

      return (
        <Grid container direction="column" sx={{ width: "100%" }} rowGap={2}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    This feature is unavailable.
                </Typography>
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    This feature is still being developed and will be available in a future update. Please check back later!
                </Typography>
                <Button variant="contained" onClick={() => navigate(-1)}>Back</Button>
            </Grid>
        </Grid>
    );


};

export default ComingSoon;