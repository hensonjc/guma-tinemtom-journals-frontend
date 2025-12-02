import { Grid, Typography, Card, CardContent, CardActions, ButtonGroup, Button, TextField, Select, MenuItem, InputLabel } from "@mui/material";

import { useState, useEffect } from "react";

import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

import dataExportingConstants from "../utils/dataExportingConstants";
import constants from "../utils/constants";

function DataExportingSelector({ prompt, callback }) {

    const onSelectHandler = (event) => {
        const selectedValue = event.target.value;
        console.log(`Selected ${prompt}:`, selectedValue);
        callback(selectedValue);
    }

    return (
        <>
            <InputLabel id="data-exporting-format-label">{prompt}</InputLabel>
            <Select fullWidth labelId="data-exporting-format-label" id="data-exporting-format-select" label={prompt} defaultValue='' onChange={onSelectHandler}>
                {
                    dataExportingConstants.map((option, index) => (
                        <MenuItem key={index} value={option}>{option}</MenuItem>
                    ))
                }
            </Select>
        </>
    );

};

function GraphicTypeExportingSelector({ prompt, callback }) {

    const onSelectHandler = (event) => {
        const selectedValue = event.target.value;
        console.log(`Selected ${prompt}:`, selectedValue);
        callback(selectedValue);
    }

    return (
        <>
            <InputLabel id="data-exporting-format-label">{prompt}</InputLabel>
            <Select fullWidth labelId="data-exporting-format-label" id="data-exporting-format-select" label={prompt} onChange={onSelectHandler}>
                {/* {
                    dataExportingConstants.map((option, index) => (
                        <MenuItem key={index} value={option}>{option}</MenuItem>
                    ))
                } */}
                <MenuItem value="metric">Metric</MenuItem>
                <MenuItem value="gauge">Gauge</MenuItem>
            </Select>
        </>
    );

};

function DataExportingTextField({ prompt, callback }) {

    const onChangeHandler = (event) => {
        const inputValue = event.target.value;
        console.log(`Input for ${prompt}:`, inputValue);
        callback(inputValue);
    }

    return (
        <>
            <TextField fullWidth label={prompt} variant="outlined" onChange={onChangeHandler} sx={{ marginTop: "1rem", marginBottom: "1rem" }}/>
        </>
    );
}

function MeasuringDashboardManagement({ adder=true, element }) {

    const [elementType, setElementType] = useState("");
    const [xVariable, setXVariable] = useState("");
    const [yVariable, setYVariable] = useState("");
    const [xValue, setXValue] = useState("");
    const [yValue, setYValue] = useState("");
    const [graphicType, setGraphicType] = useState("");

    useEffect(() => {

        if (adder && !element) {
            setElementType("adder");
        }

    }, [])

    const onAddElementClick = () => {
        setElementType("create");
    };

    const onCloseClick = () => {
        console.log("Closing element creation");
        setElementType("adder");
        setXVariable("");
        setYVariable("");
        setXValue("");
        setYValue("");
    };

    const onDeleteHandler = async () => {

        if(!confirm(`Are you sure you want to delete this element with ID ${element._id}?`)) {
            return;
        }

        const data = await fetch(`${constants.BACKEND_SERVER}/v1/data/count/two-variable-statistics/${element._id}`, {
            method: "DELETE",
            credentials: "include"
        });

        const result = await data.json();

        if (data.ok && result) {
            alert("Element deleted successfully!");
            console.log("Element deleted successfully:", result);
        } else {
            alert("Failed to delete element.");
            console.error("Failed to delete element:", result);
        }
    }

    const onSubmitHandler = async () => {

        const data = await fetch(`${constants.BACKEND_SERVER}/v1/data/count/two-variable-statistics`, {
            method: "POST",
            credentials: "include",
            body: JSON.stringify({
                variableX: xVariable,
                variableY: yVariable,
                valueOfX: xValue,
                valueOfY: yValue,
                graphicType: graphicType
            }),
            headers: {
                "Content-Type": "application/json"
            }
        });

        const result = await data.json();

        if (data.ok && result) {

            alert("Element created successfully!");
            console.log("Element created successfully:", result);
            setElementType("adder");
            setXVariable("");
            setYVariable("");
            setXValue("");
            setYValue("");
            setGraphicType("");

        }

    }

    if (element) {

        return (

        <Grid container sx={{ marginBottom: "1rem",}} direction="column" sm={12} xs={12} md={6} lg={6}>
            <Card sx={{ position: "relative", maxWidth: 345, maxHeight: "20rem", cursor: elementType === "adder" && "pointer", paddingTop: "5rem", paddingBottom: "5rem", transition: "padding 0.3s ease" }}>
                <CardContent sx={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
                    <Typography variant="h6" textAlign={"center"} fontSize={"0.75rem"}>
                            {element?.title}
                    </Typography>
                    <Typography variant="body2" textAlign={"center"} sx={{ marginTop: "1rem", marginBottom: "1rem", textAlign: "center" }}>
                        X: {element?.config?.variables[0]?.variable} = {element?.config?.variables[0]?.value + ""} <br/>
                        Y: {element?.config?.variables[1]?.variable} = {element?.config?.variables[1]?.value + ""}
                    </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="outlined" onClick={onDeleteHandler}>Delete</Button>
                </CardActions>
            </Card>
        </Grid>

        );

    }

    return (
        <Grid container sx={{ marginBottom: "1rem",}} direction="column" sm={12} xs={12} md={6} lg={6} onClick={elementType === "adder" ? onAddElementClick : undefined}>
            <Card sx={{ position: "relative", height: "100%", cursor: elementType === "adder" && "pointer", padding: elementType === "create" ? "7rem" : "3rem", transition: "padding 0.6s ease" }}>
                <CardActions  sx={{ position: "absolute", top: 0, right: 0 }}>
                    {
                        elementType === "create" && <CloseIcon onClick={onCloseClick} sx={{ cursor: "pointer" }} />
                    }
                </CardActions>
                <CardContent sx={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
                    {elementType === "adder" && <AddIcon fontSize="large" />}
                    <Typography variant="h6" textAlign={"center"}>
                            {elementType === "adder" ? "New Element" : "Create Your Element"}
                    </Typography>
                    {
                        elementType === "create" &&
                        <>
                            <Typography variant="body2" textAlign={"center"} sx={{ marginTop: "1rem", marginBottom: "1rem", textAlign: "center" }}>
                                Here you can implement the form or options to create a new dashboard element.
                            </Typography>
                            <DataExportingSelector prompt="X Variable" callback={(value) => setXVariable(value)}/>
                            <DataExportingTextField prompt="X Value" callback={(value) => setXValue(value)}/>
                            <DataExportingSelector prompt="Y Variable" callback={(value) => setYVariable(value)}/>
                            <DataExportingTextField prompt="Y Value" callback={(value) => setYValue(value)}/>
                            <GraphicTypeExportingSelector prompt="Graphic Type" callback={(value) => setGraphicType(value)}/>
                        </>
                    }
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                    {
                        elementType === "create" &&
                        <ButtonGroup variant="contained" aria-label="outlined primary button group">
                            <Button onClick={onSubmitHandler}>Create Element</Button>
                        </ButtonGroup>  
                    }
                </CardActions>
            </Card>
        </Grid>
    )


};

export default MeasuringDashboardManagement