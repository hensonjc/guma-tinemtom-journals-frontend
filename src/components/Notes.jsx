import { Grid, Typography } from "@mui/material";
import NoteCreator from "./NoteCreator";
import Note from "./Note";

function Notes({ notes }) {

    console.log(notes);

    return (
        <Grid container spacing={2} sx={{ mt: 1 }} direction="column">
            <Grid item xs={12}>
                <Typography variant="h6">Notes Manager</Typography>
            </Grid>
            <Grid item xs={12}>
                <NoteCreator />
            </Grid>
            <Grid item xs={12}>
                <Typography variant="h6">Existing Notes</Typography>
            </Grid>
            <Grid item xs={12}>
                {notes ? notes?.map(note => (
                    <Note key={note.id} id={note._id} note={note.note} date={note.date} />
                )) : null}
            </Grid>
        </Grid>
    );

};

export default Notes;