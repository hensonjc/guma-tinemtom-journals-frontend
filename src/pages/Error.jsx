import { Grid, Typography, Button } from "@mui/material";

import useNavigationData from "../utils/useNavigationData";

function Error() {

    const [navigate, _] = useNavigationData();

      return (
        <Grid container direction="column" sx={{ width: "100%" }} rowGap={2}>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    An error has occurred.
                </Typography>
            </Grid>
            <Grid size={{ lg: 4, md: 6, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    An unexpected error has occurred. Please try again later.
                </Typography>
                <Button variant="contained" onClick={() => navigate(-1)}>Back</Button>
            </Grid>
        </Grid>
    );


};

export default Error;