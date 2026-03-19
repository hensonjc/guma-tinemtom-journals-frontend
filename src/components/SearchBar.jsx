import { TextField, Button, Grid, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import { useState } from 'react'
import { Form } from 'react-router';

function SearchBar({ receiverFn, optionsReceiverFn, haveOptions = false }) {

  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchSubmit = () => {

    return receiverFn(searchTerm);

  };

  const handleOptionSelect = (option) => {

    return optionsReceiverFn(option);

    };

  return (
    <Grid container spacing={2} alignItems="center" justifyContent="center" sx={{ marginBottom: 2, width: '100%' }}>
        <Grid container size={{ lg: 10, md: 8, sm: 12, xs: 12 }}>
            <TextField
                variant="outlined"
                placeholder="Search..."
                sx={{ backgroundColor: '#f5f5f5', width: '100%' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </Grid>
        <Grid container size={{ lg: 2, md: 4, sm: 12, xs: 12 }}>
            <Button
                variant="contained"
                color="primary"
                sx={{ height: '100%', width: '100%' }}
                onClick={handleSearchSubmit}
            >
                Search
            </Button>
        </Grid>
        {haveOptions && (
            <Grid container size={{ lg: 12, md: 12, sm: 12, xs: 12 }} sx={{ mt: 2 }} >
                <RadioGroup row defaultValue={"all"} onChange={(e) => handleOptionSelect(e.target.value)}>
                    <FormControlLabel value="all" control={<Radio />} label="Find All Matching Entities" />
                    <FormControlLabel value="toBeMailed" control={<Radio />} label="Find Entities To Be Mailed" />
                    <FormControlLabel value="alreadyMailed" control={<Radio />} label="Find Entities Already Mailed" />
                </RadioGroup>
            </Grid>
        )}
    </Grid>
  );
};

export default SearchBar;
