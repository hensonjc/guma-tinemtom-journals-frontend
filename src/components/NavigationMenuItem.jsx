import { ListItem, ListItemButton, ListItemIcon, Typography } from '@mui/material';
import { useNavigate, useLocation } from 'react-router';
import { useState, useEffect } from 'react';

import AbcIcon from '@mui/icons-material/Abc';
import HomeSharpIcon from '@mui/icons-material/HomeSharp';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupsRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import PortraitRoundedIcon from '@mui/icons-material/PortraitRounded';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import DataObjectIcon from '@mui/icons-material/DataObject';

function MenuNavigationItem({ icon, label, navigateTo, isMobile=false }) {

    const navigate = useNavigate();
    let location = useLocation();
    const [selected, setSelected] = useState(location.pathname.split("/")[1] === navigateTo.split("/")[1]);
    const [selectedIcon, setSelectedIcon] = useState(null);

    useEffect(() => {

        setSelected(location.pathname.split("/")[1] === navigateTo.split("/")[1]);

    }, [location.pathname, navigateTo]);

    function navigationHandler() {

        if (navigateTo) {
            navigate(navigateTo);
        } else {
            console.warn("No navigation path provided for MenuNavigationItem");
        }

    }

    useEffect(() => {

        switch (icon) {

            case "home":
                setSelectedIcon(<HomeSharpIcon sx={{color: "white"}} />)
                break;
            case "schedule":
                setSelectedIcon(<CalendarMonthRoundedIcon sx={{ color: "white" }} />)
                break;
            case "entities":
                setSelectedIcon(<EmojiPeopleIcon sx={{ color: 'white' }} />)
                break;
            case "outreach":
                setSelectedIcon(<CampaignRoundedIcon sx={{ color: 'white' }} />)
                break;
            case "appointments":
                setSelectedIcon(<GroupRoundedIcon sx={{ color: 'white'}} />)
                break;
            case "accounts":
                setSelectedIcon(<PortraitRoundedIcon sx={{ color: 'white'}} />)
                break;
            case "tags":
                setSelectedIcon(<LocalOfferIcon sx={{ color: 'white'}} />)
                break;
            case "settings":
                setSelectedIcon(<SettingsIcon sx={{ color: 'white'}} />)
                break;
            case "logoff":
                setSelectedIcon(<LogoutIcon sx={{ color: 'white'}} />)
                break;
            case "data":
                setSelectedIcon(<DataObjectIcon sx={{ color: 'white'}} />)
                break;
            
            default:
                setSelectedIcon(<AbcIcon sx={{ color: "white" }} />)

        }


    }, [])



    return (
        <ListItem sx={{ minWidth: isMobile ? "7vw" : "20vw", maxWidth: isMobile ? "7vw" : "20vw", padding: isMobile? 0 :"0.5rem 1rem" }} disablePadding>
            <ListItemButton selected={selected} sx={{ padding: isMobile? 'auto' : 0, minHeight: 48, justifyContent: isMobile? 'center' : 'left', borderRadius: isMobile? "2px" : "10px" }} onClick={() => navigationHandler()}>
            <ListItemIcon sx={{ minWidth: 0, mr: isMobile? "auto" : 3, justifyContent: isMobile? 'center' : 'left', marginLeft: isMobile? 'auto' : "10px" }}>
                {selectedIcon}
            </ListItemIcon>
            {
                isMobile ? null : <Typography variant="body1" noWrap sx={{ textAlign: "left", color: "white", fontWeight: "bold" }}>{label}</Typography>
            }
            </ListItemButton>
        </ListItem>
    );

}

export default MenuNavigationItem;