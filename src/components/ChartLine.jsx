import { Box } from '@mui/material';
import { LineChart } from '@mui/x-charts';

function ChartLine({ data = [{ data: [1, 2, 3, 5, 8, 10] }] }) {
  return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", width: "100%", flexDirection: "column" }}>
            <LineChart 
                xAxis={data}
                series = {data}
            />
        </Box>
  );
}

export default ChartLine;