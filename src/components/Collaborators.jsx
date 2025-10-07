import { Grid, Typography, Card, CardContent } from "@mui/material";
import { useEffect, useState, useRef } from "react";
import constants from "../utils/constants.js";

function CardContentWrapper({ children }) {

    return (
        <Card variant="outlined" sx={{ marginBottom: "1rem" }}>
            <CardContent>
                {children}
            </CardContent>
        </Card>
    )

};

function Collaborators({ collaborators = [] }) {

    const [collaboratorsWithDetails, setCollaboratorsWithDetails] = useState([]);
    const initialized = useRef(false);

    useEffect(() => {

        setCollaboratorsWithDetails([]);

        if (collaborators.length === 0) return;
        if (initialized.current) return;

        initialized.current = true;
        
        collaborators.forEach(async (collaboratorId) => {

            try {

                const response = await fetch(`${constants.BACKEND_SERVER}/v1/accounts/${collaboratorId}`, {
                    method: "GET",
                    credentials: "include"
                });

                const data = await response.json();
                setCollaboratorsWithDetails(prev => [...prev, { name: data.account?.username, id: data.account?._id }]);

            } catch (err) {

                console.log(err);

            }

        });

        

    }, [collaborators]);

    return (

        <Grid container spacing={2} padding={2}>
            <Grid item xs={12}>
                {collaborators.length === 0 ? (
                    <Typography variant="body1">No collaborators available.</Typography>
                ) : (
                    collaboratorsWithDetails.map((collaborator, index) => (
                        <Grid container key={index} spacing={1} sx={{ marginBottom: "1rem" }}>
                            <Grid item>
                                <CardContentWrapper>
                                    <Typography variant="body1">Name: {collaborator.name}</Typography>
                                    <Typography variant="caption">Id: {collaborator.id}</Typography>
                                </CardContentWrapper>
                            </Grid>
                        </Grid>
                    ))
                )}
            </Grid>
        </Grid>

    );


};

export default Collaborators;