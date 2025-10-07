import { Grid, Typography, ButtonGroup, Button, TextField, Select, MenuItem, InputLabel } from "@mui/material";
import { useState } from "react";

import constants from "../../utils/constants";

import ModelMapper from "../../components/ModelMapper";

function EntitiesMassAdder() { 

    const [date, setDate] = useState(new Date());
    const [headings, setHeadings] = useState([]);
    const [mappedHeadings, setMappedHeadings] = useState({});
    const [file, setFile] = useState(null);

    console.log("New date selected:", date);

    const fileUploadHandler = async (event) => {
        const selectedFile = event.target.files[0];
        if (selectedFile && selectedFile.type === "text/csv") {

            const formData = new FormData();

            formData.append("csv", selectedFile);

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/import/mapper`, {
                method: "POST",
                body: formData,
                credentials: "include"
            });

            const data = await response.json();
            
            setHeadings(data.headings || []);

            if (!response.ok) {
                console.error("Failed to upload file:", response.statusText);
            }

            setFile(selectedFile);

            console.log("File uploaded:", selectedFile);

        } else {
            alert("Please upload a valid CSV file.");
        }
    };

    const handleMappingChange = (newMappings) => {

        setMappedHeadings(newMappings);

    }

    const onSubmitHandler = async () => {

        const formData = new FormData();

        formData.append("csv", file); // Assuming selectedFile is defined in the scope
        formData.append("name", mappedHeadings["Name"] || "");
        formData.append("address", mappedHeadings["Address"] || "");
        formData.append("type", mappedHeadings["Type"] || "");
        formData.append("district", mappedHeadings["District"] || "");
        formData.append("region", mappedHeadings["Region"] || "");
        formData.append("country", mappedHeadings["Country"] || "");
        formData.append("locationLongitude", mappedHeadings["Location (Longitude)"] || "");
        formData.append("locationLatitude", mappedHeadings["Location (Latitude)"] || "");
        formData.append("zipCode", mappedHeadings["zipCode"] || "");

        const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/import`, {
            method: "POST",
            body: formData,
            credentials: "include"
        });

        if (response.ok) {
            const data = await response.json();
            console.log("Entities imported successfully:", data);
            alert(`Successfully imported ${data.count} entities.`);
        } else {
            console.error("Failed to import entities:", response.statusText);
            alert("Failed to import entities. Please try again.");
        }

    }

    return (
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Mass Add Entity
                </Typography>
            </Grid>
            <Grid container direction="column" sx={{ width: "100%" }} alignItems="flex-start" justifyContent="flex-start">
                <Grid>
                    <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                        Use the form below to mass add entities. As of now,  only a CSV (comma separated values) file is supported.
                        Once you have uploaded the CSV file, you will need to map the columns into their respective equivalent fields in the Entity model.
                    </Typography>
                </Grid>
                <Grid>
                    <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                        Upload CSV File
                    </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                    <TextField
                        type="file"
                        variant="outlined"
                        fullWidth
                        onChange={fileUploadHandler}
                        sx={{ marginBottom: "1rem" }}
                        inputProps={{ accept: ".csv" }}
                    />
                </Grid>
                <Grid>
                    { headings.length > 0 ?
                    <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                        Map Columns
                    </Typography>
                    : null }
                </Grid>
                <Grid>
                    { headings.length > 0 ? 
                        <ModelMapper
                            headings={["Name", "Address", "Type", "District", "Region", "Country", "Location (Longitude)", "Location (Latitude)", "zipCode"]} 
                            model={headings}
                            receiverFn={handleMappingChange}
                        />
                    : null
                    }
                </Grid>
                <Grid>
                    {
                        headings.length > 0 ?
                            <Button variant="outlined" onClick={onSubmitHandler}>Submit</Button>
                            :
                            null
                    }
                </Grid>
            </Grid>
        </Grid>
    );

};

export default EntitiesMassAdder;