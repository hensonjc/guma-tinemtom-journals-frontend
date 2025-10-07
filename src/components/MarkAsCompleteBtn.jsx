import { Button } from "@mui/material";

function MarkAsCompleteBtn({ onClick, disabled=false, link, method="PUT", callback }) {

    const onClickHandler = async () => {
        const response = await fetch(link, {
            method,
        });

        return callback(response.json());
    };

    return (
        <Button 
            variant="contained" 
            color="primary" 
            onClick={onClickHandler || onClick} 
            disabled={disabled}
        >
            Mark as Complete
        </Button>
    );
}

export default MarkAsCompleteBtn;