import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import DashboardDataGrid from "../../components/DashboardDataGrid";
import useNavigationData from "../../utils/useNavigationData";
import { useState } from "react";

import constants from "../../utils/constants";

function AccountManager() {

    const [navigate, _] = useNavigationData();
    const [data, setData] = useState({});
    const [accountId, setAccountId] = useState("");

    const columns = [
        { field: '_id', headerName: 'ID', width: 300 },
        { field: 'actions', headerName: 'Actions', width: 250, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => navigate(`/accounts/manage/${params.row._id}`)}>View</Button>
                <Button onClick={() => onDeleteData(params.row._id)} disabled={params.row._id === accountId}>Delete</Button>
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

            // need to move this:
            setAccountId(data.currentAccountId);

            return data?.accounts;

        } catch (error) {
            console.error("Error fetching accounts:", error);
            return [];
        }

    }

    const onDeleteData = async (id) => {

        try {
            if (confirm(`Are you sure you want to delete this account with ID ${id}?`)) {
                const response = await fetch(`${constants.BACKEND_SERVER}/v1/accounts/delete/${id}`, {
                    method: 'DELETE',
                    credentials: "include"
                });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            }
        } catch (error) {
            console.error("Error deleting account:", error);
        }
    }

    return (

        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Account Manager
                </Typography>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={() => navigate("/accounts/manage/add")}>Add Account</Button>
                </ButtonGroup>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <DashboardDataGrid rowSelection={false} checkboxSelection={false} columns={columns} receiverFn={(params) => setData(params)} 
                    fetcherLink={"/v1/accounts"} fetcherFn={fetchAccounts} />
            </Grid>
        </Grid>

    );
}

export default AccountManager;