import { Grid, Typography,  TextField, Button } from "@mui/material";
import { useState } from "react";
import { useParams } from "react-router";
import constants from "../utils/constants";

function NoteCreator() {

    const [noteContent, setNoteContent] = useState("");
    const params = useParams();

    const onSubmitHandler = async () => {

        if(!confirm("Are you sure you want to add this note?")) {
            return;
        }

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/notes/add/${params.id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ note: noteContent }),
            credentials: "include",
        });

        if (response.ok) {
            setNoteContent("");
        }

    }

    return (
    <Grid container spacing={2} sx={{ mt: 1 }} direction="column">
      <Grid item xs={12}>
        <Typography variant="h6">Create a New Note</Typography>
      </Grid>
      <Grid item xs={12}>
        <TextField
          label="Note Content"
          multiline
          rows={4}
          fullWidth
          value={noteContent}
          onChange={(e) => setNoteContent(e.target.value)}
        />
      </Grid>
      <Grid item xs={12}>
        <Button variant="contained" color="primary" onClick={onSubmitHandler}>
          Add Note
        </Button>
      </Grid>
    </Grid>
    );
}

export default NoteCreator;