import { Grid, Typography, ButtonGroup, Button, TextField, Select, MenuItem, InputLabel } from "@mui/material";
import { useState } from "react";

import dayjs from "dayjs";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';

import constants from "../../utils/constants";

function AppointmentAdder() {

        const [date, setDate] = useState(new Date());
    
        const [name, setName] = useState("");
        const [type, setType] = useState("individual");
        const [address, setAddress] = useState("");
        const [city, setCity] = useState("");
        const [district, setDistrict] = useState("");
        const [state, setState] = useState("");
        const [zipCode, setZipCode] = useState("");
        const [longitude, setLongitude] = useState("");
        const [latitude, setLatitude] = useState("");
    
        const onSubmitHandler = async function(event) {
    
            const formData = new FormData();

            const geoJson = { type: "Point", coordinates: [parseFloat(longitude), parseFloat(latitude)] }
    
            formData.append("name", name);
            formData.append("type", type);
            formData.append("address", address);
            formData.append("city", city);
            formData.append("district", district);
            formData.append("state", state);
            formData.append("zipCode", zipCode);
            formData.append("location", JSON.stringify(geoJson));
            formData.append("appointmentScheduledDate", date);

            const response = await fetch(`${constants.BACKEND_SERVER}/v1/entities/appointments/create`, {
                method: "POST",
                credentials: "include",
                body: formData
            });
    
            if (!response.ok) {
                console.error("Failed to create entity:", response.statusText);
                alert("Failed to create entity: " + response.statusText);
                return;
            }
    
            const result = await response.json();
            console.log("Entity created successfully:", result);
    
        }
    
        console.log("New date selected:", date);
    
        return (
            <Grid container direction="column" sx={{ width: "100%" }}>
                <Grid container sx={{ width: "100%" }}>
                    <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                        Add Entity
                    </Typography>
                </Grid>
                <Grid container direction="column" sx={{ width: "100%" }} alignItems="flex-start" justifyContent="flex-start">
                    <Grid>
                        <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                            Use the form below to add a new entity with an appointment. Entities are generic containers representing
                            objects such as individuals, households, organizations, or government bodies. Appointments are when
                            entities are scheduled to receive a service from you. This form is used to create appointments for entities that
                            currently do not exist yet.
                        </Typography>
                    </Grid>
                    <Grid>
                        <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                            Identifying Information
                        </Typography>
                    </Grid>               
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="Name"
                            variant="outlined"
                            fullWidth
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <InputLabel id="entity-type-label">Type</InputLabel>
                        <Select
                            label="Type"
                            variant="outlined"
                            fullWidth
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            labelId="entity-type-label"
                            sx={{ marginBottom: "1rem" }}
                        >
                            <MenuItem value="individual">Individual</MenuItem>
                            <MenuItem value="household">Household</MenuItem>
                            <MenuItem value="business">Business</MenuItem>
                            <MenuItem value="government">Government</MenuItem>
                        </Select>
                    </Grid>
                    <Grid>
                        <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                            General Location Information
                        </Typography>
                    </Grid>  
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="Address"
                            variant="outlined"
                            fullWidth
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="City"
                            variant="outlined"
                            fullWidth
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="District"
                            variant="outlined"
                            fullWidth
                            value={district}
                            onChange={(e) => setDistrict(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="State"
                            variant="outlined"
                            fullWidth
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="ZIP Code"
                            variant="outlined"
                            fullWidth
                            value={zipCode}
                            onChange={(e) => setZipCode(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid>
                        <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                            Specific Location Information
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="Longitude"
                            variant="outlined"
                            fullWidth
                            value={longitude}
                            onChange={(e) => setLongitude(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <TextField
                            label="Latitude"
                            variant="outlined"
                            fullWidth
                            value={latitude}
                            onChange={(e) => setLatitude(e.target.value)}
                            sx={{ marginBottom: "1rem" }}
                        />
                    </Grid>
                    <Grid>
                        <Typography variant="h6" sx={{ marginBottom: "1rem" }}>
                            Appointment Information
                        </Typography>
                    </Grid>
                    <Grid>
                        <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                            Use the form below to add an appointment for the entity you are creating. This appointment will be scheduled
                            for the date and time you select.
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        {/* <TextField
                            label="Appointment Date"
                            type="date"
                            variant="outlined"
                            fullWidth
                            value={appointmentDate.toISOString().split("T")[0]} // Format date to YYYY-MM-DD
                            onChange={(e) => setAppointmentDate(new Date(e.target.value))}
                            sx={{ marginBottom: "1rem" }}
                        /> */}
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker label="Scheduled Date and Time" value={dayjs(date)} onChange={(newValue) => setDate(newValue)} />
                        </LocalizationProvider>
                    </Grid>
                </Grid>
                <Grid sx={{ width: "100%" }}>
                    <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                        <Button onClick={onSubmitHandler}>Create Entity and Appointment</Button>
                    </ButtonGroup>
                </Grid>
            </Grid>
        );

};

export default AppointmentAdder;