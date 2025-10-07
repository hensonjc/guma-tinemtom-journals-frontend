import { Skeleton, Stack } from "@mui/material";

function Loading() {

    const styles = function(fontSize, width="50%") {
        return { fontSize, bgcolor: 'grey.300', width }
    }

    return (
        <Stack spacing={2}>
            <Skeleton variant="text" sx={styles('3rem', "75%")} animation={"pulse"}/>
            <Skeleton variant="text" sx={styles('2rem', "50%")} animation={"pulse"}/>
            <Skeleton variant="text" sx={styles('2rem', "25%")} animation={"pulse"}/>
            <Skeleton variant="text" sx={styles('2rem', "25%")} animation={"pulse"}/>
            <Skeleton variant="text" sx={styles('2rem', "25%")} animation={"pulse"}/>
            <Skeleton variant="rectangular" width={"100%"} height={60} sx={{ bgcolor: 'grey.300' }}/>
            <Skeleton variant="rectangular" width={"100%"} height={60} sx={{ bgcolor: 'grey.300' }}/>
            <Skeleton variant="rectangular" width={"100%"} height={60} sx={{ bgcolor: 'grey.300' }}/>
            <Skeleton variant="rectangular" width={"100%"} height={60} sx={{ bgcolor: 'grey.300' }}/>
        </Stack>
    );

};

export default Loading;