import { Box, Typography } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';

function ChartBar({ dataset=[{ month: "july", value: 2}, { month: "august", value: 7}, {month: "september", value: 8}],
                    dataKeyX = "month",
                    dataKeyY = "value",
                    }) {

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", width: "100%", flexDirection: "column" }}>
            <BarChart
                dataset={dataset}
                xAxis={[{ dataKey: dataKeyX , barGapRatio: 0.5, categoryGapRatio: 0.1, scaleType: 'band' }]}
                series={[{ dataKey: dataKeyY, label: "Values" }]}
                height={350}
                margin={0}
                sx={{
                    ['& .MuiBarChart-bar']: {
                        fill: '#483AA0',
                    },
                }}
            />
        </Box>
    );

}

export default ChartBar;