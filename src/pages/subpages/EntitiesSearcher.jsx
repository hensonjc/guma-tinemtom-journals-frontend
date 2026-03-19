import { Grid, Typography, Button, ButtonGroup } from '@mui/material';
import { useState, useEffect, useCallback } from "react";

import DashboardDataGrid from '../../components/DashboardDataGrid';
import SearchBar from '../../components/SearchBar';

import constants from '../../utils/constants';
import useNavigationData from '../../utils/useNavigationData';

function EntitiesSearcher() {

    const [ loading, setLoading ] = useState(false);
    const [ search, setSearch ] = useState("");
    const [ options, setOptions ] = useState(null);
    const [ selectedRows, setSelectedRows ] = useState([]);
    const [ navigate, _ ] = useNavigationData();

    const columns = [
        { field: '_id', headerName: 'ID', width: 150 },
        { field: 'name', headerName: 'Name', width: 150 },
        { field: 'address', headerName: 'Address', width: 150 },
        { field: 'country', headerName: 'Country', width: 150 },
        { field: 'district', headerName: 'District', width: 150 },
        { field: 'status', headerName: 'Status', width: 150 },
        { field: 'actions', headerName: 'Actions', width: 250, renderCell: (params) => (
            <ButtonGroup variant="outlined" aria-label="outlined primary button group">
                <Button onClick={() => navigate(`/entities/manage/${params.row._id}`)}>View</Button>
                <Button onClick={async () => onDeleteData(params.row._id)}>Delete</Button>
            </ButtonGroup>
        ) },
        { field: 'createdAt', headerName: 'Created At', width: 150 },
        { field: 'updatedAt', headerName: 'Updated At', width: 150 },
    ];

    const onSearchHandler = useCallback(async () => {

        try {
            setLoading(true);
            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/search?q=${encodeURIComponent(search)}${options ? `&option=${encodeURIComponent(options)}` : ""}`, 
            { credentials: "include",
                method: "GET"
             });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();

            console.log(data);
            setLoading(false);
            return data?.entities;

        } catch (error) {
            console.error("Error fetching search results:", error);
        }

    }, [search, options]);

    return (
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Search Entities
                </Typography>
            </Grid>
            <Grid container direction="column" sx={{ width: "100%" }} alignItems="flex-start" justifyContent="flex-start" rowGap={2}>
                <Grid container sx={{ width: "100%" }}>
                    <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                        Use the search bar below to find entities by name.
                    </Typography>
                </Grid>
                <Grid container sx={{ width: "100%" }}>
                    <SearchBar haveOptions={true} receiverFn={(searchTerm) => setSearch(searchTerm)} optionsReceiverFn={(options) => setOptions(options)}/>
                </Grid>
                <Grid container sx={{ width: "100%" }}>
                    <DashboardDataGrid loading={loading} rowSelection={false} rowSelectionModel={selectedRows} rowSelectionHandlerFn={(data) => setSelectedRows(data)} checkboxSelection={false} columns={columns} fetcherFn={onSearchHandler} fetcherLink={`/v1/entities/search?q=${encodeURIComponent(search)}${options ? `&option=${encodeURIComponent(options)}` : ""}`} receiverFn={(data) => data}/>
                </Grid>
            </Grid>
        </Grid>
    )


};

export default EntitiesSearcher;