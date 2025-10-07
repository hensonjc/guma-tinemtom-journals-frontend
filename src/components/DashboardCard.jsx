import { Card, CardContent, Typography, Grid } from '@mui/material'
import QuestionMarkIcon from '@mui/icons-material/QuestionMark';


function DashboardCard({ title, content, icon }){

    return (
        <Card sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 2, boxShadow: 3, paddingRight: 30}}>
            <CardContent sx={{ textAlign: "left" }}>
                <Grid container justifyContent="space-between" alignItems="center" sx={{ marginBottom: 2 }}>
                    <Grid flex={1}>
                        {icon ? icon : <QuestionMarkIcon sx={{ backgroundColor: "#A49DFF", fontSize: 25, color: '#483AA0', borderRadius: "5px" }} />}
                    </Grid>
                    <Grid flex={2}>
                        <Typography variant="h5" component="div" sx={{ fontWeight: 'bolder', color: '#483AA0' }}>{title || "Missing title"}</Typography>
                    </Grid>
                </Grid>
                <Grid container justifyContent="left" alignItems="center" sx={{ marginBottom: 2 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ marginTop: 1 }}>
                        {content || "No content available"}
                    </Typography>
                </Grid>
            </CardContent>
        </Card>
    );

}

export default DashboardCard;

