import { Grid, Typography, Card, CardContent, ButtonGroup, Button } from '@mui/material';

import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";

import useSWR from 'swr';

import constants from '../../utils/constants';
import { useState } from 'react';

function UserAnalytics() {

    const [navigate, _] = useNavigationData();
    const [data, setData] = useState({});

    const columns = [
        { field: '_id', headerName: 'ID', width: 300 },
        { field: 'actions', headerName: 'Actions', width: 250, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => navigate(`/data/user-analytics/${params.row._id}`)}>View</Button>
            </ButtonGroup>
        ) }
    ];

    const fetchAccounts = async () => {

        try {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/accounts`, { credentials: "include" });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            console.log("Fetched accounts:", data);

            return data?.accounts;

        } catch (error) {
            console.error("Error fetching accounts:", error);
            return [];
        }

    }

        return (
            <Grid container sx={{ marginBottom: "1rem" }} direction="row" columns={3} spacing={2}>
                <Grid container sx={{ width: "100%" }}>
                    <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                       User Analytics
                    </Typography>
                </Grid>
                <Grid container sx={{ width: "100%" }} direction="row" columns={3} spacing={2}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} 
                    fetcherLink={"/v1/accounts"} fetcherFn={fetchAccounts} />
                </Grid>
            </Grid>
        );
    
};

export default UserAnalytics;