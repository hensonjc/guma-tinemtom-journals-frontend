import { Grid, Typography } from '@mui/material';
import { useParams } from 'react-router';

import ErrorSubPage from './ErrorSubPage';

function Sched({ id }) {

    const params = useParams();

    return (
        <>
        { typeof(id) !== "undefined" || !params.hasOwnProperty("id") ? 
        <ErrorSubPage /> : 
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Schedule Details for ID: {id || params.id}
                </Typography>
            </Grid>
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Name: (string)
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Date: (date)
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Starting Time: (datetime)
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem"}} gutterBottom>
                    Ending Time: (datetime)
                </Typography>
            </Grid>
        </Grid>
        }
        </>

    );

};

export default Sched;