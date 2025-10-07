import { TextField, Button, Grid } from '@mui/material';
import { useState } from 'react'

function SearchBar({ receiverFn }) {

  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchSubmit = () => {

    return receiverFn(searchTerm);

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
    </Grid>
  );
};

export default SearchBar;
