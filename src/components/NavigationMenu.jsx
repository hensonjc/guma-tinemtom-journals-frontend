import { Drawer, Toolbar, Divider, List, ListSubheader, Typography, useMediaQuery, Menu } from '@mui/material';
import NavigationMenuItem from './NavigationMenuItem';
import NavigationPages from '../constants/NavigationPages';



function NavigationMenu() {

    const isMobile = useMediaQuery((theme) => theme.breakpoints.down('md'));

    return (
        <>
            <Drawer variant={"permanent"} open={true} anchor="left" color="primary" borderRight={"none"} sx={{"& .MuiDrawer-paper": {
                borderRight: "none",
            }}}>
                    <Toolbar sx={{backgroundColor: "#0E2148"}}>
                        <div style={{display: "flex", justifyContent: "center", alignItems: "center", width: "100%"}}>
                            {
                                isMobile ? null : <Typography variant="h1" noWrap component="div" align="center" sx={{color: "white", fontSize: "1rem", fontWeight: "bolder"}}>
                            GTJournals
                            </Typography>
                            }
                        </div>
                    </Toolbar>
                    <List sx={{backgroundColor: "#0E2148", height: "150vh"}} disablePadding>
                        {
                            isMobile ? null : <ListSubheader sx={{color: "white", fontSize: "0.75rem", fontWeight: "bolder", backgroundColor: "#0E2148"}}>Dashboard</ListSubheader>
                        }
                        {NavigationPages.map((page) => (
                            <NavigationMenuItem key={page.navigateTo} label={page.name} navigateTo={page.navigateTo} icon={page?.icon} isMobile={isMobile} />
                        ))}
                    </List>
                    <List sx={{backgroundColor: "#0E2148", height: "150vh"}} disablePadding>
                        {
                            isMobile ? null : <ListSubheader sx={{color: "white", fontSize: "0.75rem", fontWeight: "bolder", backgroundColor: "#0E2148"}}>Options</ListSubheader>
                        }
                        <NavigationMenuItem key={"/logoff"} label={"Log Off"} navigateTo={"/logoff"} isMobile={isMobile} icon={"logoff"} />
                    </List>
            </Drawer>
        </>
    );

};

export default NavigationMenu;