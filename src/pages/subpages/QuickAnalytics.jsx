import { Grid, Typography, Card, CardContent } from '@mui/material';

import useSWR from 'swr';

import constants from '../../utils/constants';

function Analytic({ title, statistic, suffix='', prefix='' }) {

    return (
        <>
        <Card>
            <CardContent>
                <Typography variant="h6" textAlign={"center"}>
                    {title}
                </Typography>
                <Typography variant="body2" textAlign={"center"}>
                    {prefix}{statistic}{suffix}
                </Typography>
            </CardContent>
        </Card>
        </>
    );

}

function QuickAnalytics() {

    const fetcher = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/data/quick-analytics`, {
            method: "GET",
            credentials: "include"
        });

        const data = await response.json();

        return data;

    }

    const { data, error, isLoading } = useSWR(`${constants.BACKEND_SERVER}/v1/data/quick-analytics`, fetcher);

    console.log(data);

    return (
        <Grid container sx={{ marginBottom: "1rem" }} direction="row" columns={3} spacing={2}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                   Quick Analytics
                </Typography>
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Analytic title="Total Entities" statistic={data?.totalEntities} />
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Analytic title="Total Tags" statistic={data?.totalTags} />
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Analytic title="Total Amount of Outreaches" statistic={data?.totalAmountOfOutreaches} />
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Analytic title="Mean Time for Outreach" statistic={Math.ceil(data?.meanTimeToOutreach)} suffix=" days" />
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Analytic title="Mean Time for Appointment" statistic={Math.ceil(data?.meanTimeToAppointment)} suffix=" days" />
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Analytic title="Mean Time for Outreach and Appointment combined" statistic={Math.ceil(data?.meanTotalTimeFromOutreachToAppointment)} suffix=" days" />
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Analytic title="Mean Time for Outreach and Appointment combined" statistic={Math.ceil(data?.meanTotalTimeFromOutreachToAppointment)} suffix=" days" />
            </Grid>
        </Grid>
    );

};

export default QuickAnalytics;