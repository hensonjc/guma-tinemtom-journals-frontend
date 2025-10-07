import { Grid, Typography, ButtonGroup, Button } from "@mui/material";
import { useState } from "react";
import DateSelector from "../../components/DateSelector";
import TimeSelector from "../../components/TimeSelector";

import constants from "../../utils/constants";

function ScheduleAdder() { 

    const [date, setDate] = useState(new Date());
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const onSubmitHandler = async () => {

        const scheduleData = {
            startTime: startTime,
            endTime: endTime
        };

        try {
            const response = await fetch(`${constants.BACKEND_SERVER}/v1/account/me/schedule`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(scheduleData),
                credentials: 'include' // Include credentials to send cookies
            });

            if (!response.ok) {
                alert("An error has occurred while attempting to submit schedule.");
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            alert("Schedule successfully added.");
            console.log("Schedule added successfully:", result);

        } catch (error) {
            console.error("Error adding schedule:", error);
        }

    }

    return (
        <Grid container direction="column" sx={{ width: "100%" }}>
            <Grid container sx={{ width: "100%" }}>
                <Typography variant="h5" sx={{ marginBottom: "1rem" }}>
                    Add Availability
                </Typography>
            </Grid>
            <Grid container direction="column" sx={{ width: "100%" }} alignItems="flex-start" justifyContent="flex-start">
                <Grid>
                    <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                        Use the form below to add a new schedule. You can specify the date and time for the schedule.
                    </Typography>
                </Grid>
                <Grid>
                        <Typography variant="body1">
                            Date:
                        </Typography>
                    <DateSelector receiverFn={(date) => setDate(date)} dateInput={date}/>
                </Grid>
                <Grid container direction="row" spacing={3} sx={{ marginBottom: "1rem" }}>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6}}>
                        <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                            Time Start:
                        </Typography>
                        <TimeSelector receiverFn={(time) => setStartTime(time)} dateInput={date} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6}}>
                        <Typography variant="body1" sx={{ marginBottom: "1rem" }}>
                            Time End:
                        </Typography>
                        <TimeSelector receiverFn={(time) => setEndTime(time)} dateInput={date} />
                    </Grid>
                </Grid>
            </Grid>
            <Grid sx={{ width: "100%" }}>
                <ButtonGroup variant="outlined" aria-label="outlined primary button group" sx={{ marginBottom: "1rem" }}>
                    <Button onClick={onSubmitHandler}>Submit Schedule</Button>
                </ButtonGroup>
            </Grid>
        </Grid>
    );

};

export default ScheduleAdder;