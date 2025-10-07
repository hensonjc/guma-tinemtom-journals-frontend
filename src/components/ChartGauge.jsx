
import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge';
import { Box, Typography } from '@mui/material';

function ChartGauge({ value = 1, valueMax = 100 }) {

    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", width: "100%", flexDirection: "column" }}>
                <Gauge
                    value={value}
                    valueMax={valueMax}
                    startAngle={-110}
                    endAngle={110}
                    height={350}
                    sx={{
                        ['& .MuiGauge-valueText']: {
                            fontSize: 40,
                            transform: 'translate(0px, 0px)',
                            fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
                        },
                        [`& .${gaugeClasses.valueArc}`]: {
                            fill: '#483AA0',
                        },
                        }}
                    text={({ value, valueMax }) => `${value} / ${valueMax}`
                    }
                />
            </Box>
        </>
    );

}

export default ChartGauge;