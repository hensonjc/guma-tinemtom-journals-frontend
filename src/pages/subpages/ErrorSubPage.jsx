import { Grid, Typography, Button } from "@mui/material";

import useNavigationData from "../../utils/useNavigationData";

function ErrorSubPage({ message }) {

    const [navigate, _] = useNavigationData();

        return (
            <>
                <Grid container direction="column" sx={{ width: "100%" }}>
                    <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                        <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                            Error
                        </Typography>
                    </Grid>
                    <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ marginBottom: "1rem" }}>
                        <Typography variant="body1">
                            {message || "An error has occurred. Please report this to your system administrator."}
                        </Typography>
                    </Grid>
                    <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                        <Button variant="contained" color="primary" onClick={() => navigate(-1)}>
                            Back
                        </Button>
                    </Grid>
                </Grid>
            </>
        );

};

export default ErrorSubPage;