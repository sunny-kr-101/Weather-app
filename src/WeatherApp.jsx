import { useState } from 'react'
import SearchBox from './Searchbox'
 import Infobox from './infobox'

export default function WeatherApp(){

    const[weatherinfo,setweatherinfo]=useState({
        city:"",
        temp: "36",
        max_temp: "36",
        min_temp: "36",
        humidity: "43",
        feels_like: "40",
        description: "dot",
      
    })
     let updateinfo=(result)=>{
        setweatherinfo(result)
     }
    return(

        <div style={{textAlign:"center"}}>
            <h1>Weather App BY SUNNY❤️</h1>
            <SearchBox updateinfo={updateinfo}/>
            <Infobox info={weatherinfo}/>
        </div>
    )

}