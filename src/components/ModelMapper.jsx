import { Grid, Select, MenuItem, Typography } from "@mui/material";
import { useState, useEffect } from "react";

function ModelMapper({ headings, model, receiverFn }) {

    const [modelHeadings, setModelHeadings] = useState({});
    const [entityHeadings, setEntityHeadings] = useState([]);
    const [mappedHeadings, setMappedHeadings] = useState({});

    useEffect(() => {

        if (mappedHeadings) {

            receiverFn(mappedHeadings);

        }

    }, [mappedHeadings]);

    useEffect(() => {

        setModelHeadings({});

        if (model) {

            model.forEach((head) => {

                setModelHeadings((prev) => {
                    return {...prev, [head]: "" };
                });

            });

        };

    }, [model]);

    useEffect(() => {

        setEntityHeadings([]);

        if (headings) {

            setEntityHeadings((prev) => [...prev, ...headings]);

        };

    }, [headings]);

    return (
        <Grid container direction="column" sx={{ width: "100%" }}>

            {
                entityHeadings.map((heading, index) => {

                    return (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                            <Grid>
                                <Typography variant="body1" sx={{ marginBottom: "0.5rem" }}>
                                    {heading}
                                </Typography>
                            </Grid>
                            <Select
                                value={modelHeadings[heading] || ""}
                                onChange={(e) => {
                                    setModelHeadings((prev) => {
                                        return { ...prev, [heading]: e.target.value };
                                    });
                                    setMappedHeadings((prev) => {
                                        return { ...prev, [heading]: e.target.value };
                                    });
                                }}
                                fullWidth
                                variant="outlined"
                                sx={{ marginBottom: "1rem" }}
                            >
                                {model.map((modelHeading, idx) => (
                                    <MenuItem key={idx} value={modelHeading}>
                                        {modelHeading}
                                    </MenuItem>
                                ))}
                            </Select>
                        </Grid>
                    );

                })

            }

        </Grid>
    );


};

export default ModelMapper;