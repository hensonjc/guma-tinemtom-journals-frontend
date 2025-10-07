import { Box, Typography, useMediaQuery } from "@mui/material";
import QuestionMarkIcon from '@mui/icons-material/QuestionMark';

import { useNavigate } from "react-router";

function DashboardButton({ onClick, label, Icon, navigateTo }) {

  const navigate = useNavigate();

  return (
    <Box sx={{
      display: "flex",
      width: "100%",
      height: "100%",
      maxWidth: "30rem",
      maxHeight: "10rem",
      backgroundImage: "linear-gradient(45deg, #A49DFF, #483AA0)",
      borderRadius: "8px",
      cursor: "pointer",
      padding: "1rem",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
      flexDirection: "column",
    }} onClick={navigateTo ? () => navigate(navigateTo) : onClick}>
      <Box sx={{ width: "100%", textAlign: "right", fontWeight: "bold"}}>
        <Typography variant="body2" sx={{ color: "white", fontSize: "1.5rem", padding: 1.5 }}>
          {label || "Default Button"}
        </Typography>
      </Box>
      <Box sx={{ width: "100%", textAlign: "left"}}>
        {Icon ? <Icon sx={{ color: "#483AA0", fontSize: 50 }} /> : <QuestionMarkIcon sx={{ color: "#483AA0", fontSize: 50 }} />}
      </Box>
    </Box>
  );
};

export default DashboardButton;