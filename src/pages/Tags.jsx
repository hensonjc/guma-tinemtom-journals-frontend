import { Grid, Typography, Chip, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";

import constants from "../utils/constants.js";

function Tags() {

    const [existingTags, setExistingTags] = useState([]);
    const [updatingTags, setUpdatingTags] = useState(false);
    const [tag, setTag] = useState("");

    useEffect(() => {

        if (updatingTags) return;

        const fetchTags = async function() {

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/tags`, {
                method: "GET",
                credentials: "include"
            })

            const data = await response.json();

            setExistingTags(data.tags);
        }

        fetchTags();

    }, [updatingTags]);

    useEffect(() => {

        console.log(existingTags);

    }, [existingTags])

    const onAddTag = async function(newTag) {

        setUpdatingTags(true);

        const json = JSON.stringify({
            tagName: newTag
        })

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/tags/create`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: "include",
            body: json
        });

        const data = await response.json();

        setUpdatingTags(false);

        if (!response.ok) {
            console.error("Failed to create tag:", response.statusText);
            alert("Failed to create tag: " + response.statusText);
            return;
        }

        console.log(data);

    }

    const onRemoveTag = async function(selectedTag) {

        if (!confirm("Are you sure you want to delete this tag?")) return;

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/tags/delete/${selectedTag}`, {
            method: "DELETE",
            credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Failed to delete tag:", response.statusText);
            alert("Failed to delete tag: " + response.statusText);
            return;
        }

        console.log(data);

        const filtered = existingTags.filter((tag) => tag._id !== selectedTag)
        setExistingTags(filtered);

    }
    
    return (
        <Grid container sx={{ marginBottom: "1rem" }} direction="column">
            <Grid item lg={4} md={6} sm={12} xs={12}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Tags Management
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                    Here you can manage your tags. Add or remove tags as needed.
                </Typography>
            </Grid>
            <Grid item lg={4} md={6} sm={12} xs={12} sx={{marginBottom: "1rem"}}>
                <Typography variant="h6">
                    Current Tags:
                </Typography>
                <Grid item>
                    {
                        existingTags?.length !== 0 ? existingTags?.map((value) => (

                            <Chip key={value._id} label={value.name} onDelete={() => onRemoveTag(value._id)} />

                        )) : <Typography variant="body1">None.</Typography>
                    }
                </Grid>
            </Grid>
            <Grid container lg={4} md={6} sm={12} xs={12} direction="column" sx={{ marginBottom: "1rem" }}>
                <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                    Add Tags
                </Typography>
                <Grid container direction="column" spacing={2}>
                    <Grid item xs={12}>
                        <TextField label="New Tag Name" value={tag} onChange={(e) => {setTag(e.target.value)}} fullWidth />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" color="primary" onClick={() => onAddTag(tag)}>
                            Add Tag
                        </Button>
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );


};

export default Tags;