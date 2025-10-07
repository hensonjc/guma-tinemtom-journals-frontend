import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

import { useState, useEffect } from 'react';

import { useMediaQuery } from '@mui/material';

import dayjs from 'dayjs';

function DateSelector({ receiverFn, dateInput }) {

  const [date, setDate] = useState(dayjs(dateInput));

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  useEffect(() => {

    if (date) {

      return receiverFn(date);

    }

  }, [date])

  function handleOnChange(newValue) {

    setDate(newValue);
    return;

  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateCalendar value={date} onChange={handleOnChange} sx={{ width: isMobile ? 250 : null, height: isMobile ? 250 : null}}/>
    </LocalizationProvider>
  );

}

export default DateSelector;