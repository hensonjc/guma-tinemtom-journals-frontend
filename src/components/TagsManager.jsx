import { Grid, Typography, Chip, Select, MenuItem, Button } from '@mui/material';
import { useState, useEffect } from "react";
import { useParams } from 'react-router';
import constants from "../utils/constants.js";

function TagsManager({ tags }) {

    // tags : ["tag_id1", "tag_id2"]

    const [allTags, setAllTags] = useState({});
    const [existingTags, setExistingTags] = useState([]);
    const [selectedTag, setSelectedTag] = useState("");

    const params = useParams();

    useEffect(() => {

        if (tags) {

            setExistingTags(tags);

        }

    }, [tags])

    useEffect(() => {

        async function parseTags() {

            try {

                const response = await fetch(`${constants.BACKEND_SERVER}/v1/tags`, { credentials: "include" });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                const fetchedTags = data?.tags || [];

                console.log("fetched tags:", fetchedTags);

                const tagsAsDictionary = {}
                
                fetchedTags.forEach((tag) => {
                    tagsAsDictionary[tag._id] = tag.name;
                });

               setAllTags(tagsAsDictionary);

            } catch (err) {

                console.error("Error fetching tags:", err);
                setAllTags([]);
                return;
            }

        }

        parseTags();

    }, []);

    const onDeleteChip = (tagId) => {

        const updatedTags = existingTags.filter((id) => id !== tagId);
        setExistingTags(updatedTags);
        
    };

    const onAddNewChip = (tagId) => {

        if (existingTags.includes(tagId)) {
            alert("Tag already exists!");
            return;
        }

        setExistingTags((prev) => [...prev, tagId]);
        setSelectedTag("");

    }

    const onSubmitNewTags = async () => {

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/tags/update/${params.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ tags: existingTags })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Tags updated successfully!");
        }
        else {
            alert("Error updating tags: " + data.message);
        }

    }

    return (
        <Grid container spacing={1} sx={{ marginTop: 1 }} direction="column">
            <Grid item>
                {
                    existingTags.map((tagId) => {

                        // find the name of the tag using allTags

                        const nameOfTag = Object.entries(allTags).find(([id, name]) => id === tagId)?.[1] || "Unknown Tag";

                        return <Chip key={tagId} label={nameOfTag} onDelete={() => onDeleteChip(tagId)}></Chip>

                    })
                }
            </Grid>
            <Grid item>

                <Typography variant="body2" color="textSecondary">
                    You can use this selector to add a new tag to this entity.
                </Typography>
                <Select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    displayEmpty
                    sx={{ marginTop: 1, marginBottom: 1, minWidth: 200 }}
                >
                    <MenuItem value="" disabled>
                        Select a tag to add
                    </MenuItem>
                    {
                        Object.entries(allTags).map(([id, name]) => (
                            <MenuItem key={id} value={id} onClick={() => {
                                setSelectedTag(id);
                            }}>
                                {name}
                            </MenuItem>
                        ))
                    }
                </Select>
                <Button variant="outlined" onClick={() => onAddNewChip(selectedTag)} disabled={!selectedTag} sx={{ marginLeft: 2, marginRight: 2 }}>
                    Add Tag
                </Button>

                <Button variant="contained" onClick={onSubmitNewTags} sx={{ marginLeft: 2 }}>
                    Save Changes
                </Button>

            </Grid>
        </Grid>
    );


};

export default TagsManager;