import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

import { useState } from 'react';


export default function SearchBox({ updateinfo }) {
    let [city, setcity] = useState("")
    let [Err, setErr] = useState(false)

    const geoapikey = "https://api.openweathermap.org/data/2.5/weather";
    const Api_key = "f4566ae378a1051ffe2bbd17c92544c5";


    let getweatherinfo = async () => {

        try {
            let res = await fetch(`${geoapikey}?q=${city}&appid=${Api_key}&units=metric`);
            let jsonres = await res.json();
            console.log(jsonres)
            let result = {
                city: city,
                temp: jsonres.main.temp,
                max_temp: jsonres.main.temp_max,
                min_temp: jsonres.main.temp_min,
                humidity: jsonres.main.humidity,
                feels_like: jsonres.main.feels_like,
                description: jsonres.weather[0].description,
                main: jsonres.weather[0].main,
                pressure: jsonres.main.pressure,


            }
            // console.log(result);
            return result;
        } catch (err) {
            throw err;

        }
    }



    let handlechange = (event) => {
        setcity(event.target.value)
          if(Err) setErr(false)

    }

    let handlesubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city)
            setcity("")
            let newinfo = await getweatherinfo()
            updateinfo(newinfo);
            setErr(false)
        } catch (err) {
            setErr(true)
        }
    }
    return (
        <div>
            <h3> Search for Weather</h3>
            <form onSubmit={handlesubmit}>
                <TextField id="outlined-basic" label="City Name" variant="outlined" value={city} onChange={handlechange} required /><br /><br />
                <Button variant="contained" type='submit' color='success'>submit </Button>
                {Err && <p style={{ color: "red" }}>no data found</p>}

            </form>
        </div>
    )
}