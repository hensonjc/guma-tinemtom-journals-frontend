import { Grid, Typography } from "@mui/material";
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

import constants from "../utils/constants";

import { useParams } from "react-router";

function Note({ id, note, date }) {

    const params = useParams();

    const onDeleteHandler = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/notes/delete/${params.id}/${id}`, {
            method: "DELETE",
            credentials: "include",
        });

        const data = await response.json();

        if (response.ok) {
            alert(data.message);
        } else {
            alert("Failed to delete note. Please try again later.");
        }

    }

    return (
        <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} direction="row-reverse" display="flex">
                <DeleteForeverIcon color="error" onClick={onDeleteHandler} sx={{ cursor: "pointer" }}/>
            </Grid>
            <Grid item xs={12}>
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>{date}</Typography>
                <Typography variant="body2">{note}</Typography>
            </Grid>
        </Grid>
    );

};

export default Note;