import { Grid } from "@mui/material";
import NavigationMenuBreadcrumbs from "./NavigationMenuBreadcrumbs";
import { useLocation } from "react-router";

function Page({ children }) {

    const location = useLocation();

    return <Grid container sx={{ height: "100%", width: "100%", backgroundColor: "white", borderRadius: "10px", padding: "1rem" }}>
        <Grid container size={12}>
            <NavigationMenuBreadcrumbs pathname={location.pathname}/>
        </Grid>
        <Grid container sx={{minHeight: "87vh", flexDirection: "column", width: "100%"}}>
            {children}
        </Grid>
    </Grid>

}

export default Page;