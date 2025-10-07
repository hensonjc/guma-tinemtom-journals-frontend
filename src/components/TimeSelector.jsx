import { DigitalClock } from '@mui/x-date-pickers/DigitalClock';
import { useState, useEffect } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';

function TimeSelector({ receiverFn, dateInput }) {

  const [date, setDate] = useState(dayjs(dateInput));

  useEffect(() => {

    if (dateInput) {

      setDate(dayjs(dateInput));

    }

  }, [dateInput]);

  useEffect(() => {

    if (date) {

      return receiverFn(date);

    }

  }, [date]);

  function handleOnChange(newValue) {

    setDate(newValue);
    return;

  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DigitalClock timeStep={60} value={date} onChange={handleOnChange} />
    </LocalizationProvider>
  );

}

export default TimeSelector;
