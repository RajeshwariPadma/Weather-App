import React, { useEffect, useRef, useState } from "react";

import Box from '@mui/material/Box';
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import SearchIcon from '@mui/icons-material/Search';
import sunImage from "../assets/sunImage.jpg";
import AirIcon from '@mui/icons-material/Air';
import HumidityImage from "../assets/HumidityImage.jpg";

import  weatherImagebg_day from "../assets/weatherImagebg_day.jpg";
import  weatherImagebg_night from "../assets/weatherImagebg_night.jpg";

 export const  Weather = () => {

   // const inputRef = useRef();
   const[isDay , setIsDay] = useState(true);
   const[city , setCity] = useState("");
   const[weatherData , setWeatherData] = useState(false);

   const Search = async (city)=>{

      if(city === ""){
         alert("Please Enter city name");
         return;
      }

      try {
         
         const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHERAPP_ID}`;

         const response = await fetch(url);
         const data = await response.json();

         if(!response.ok){
            alert(data.message);
            return;
         }
       
         console.log(data);

         const icons = data.weather[0].icon ;

         const currentTime = data.dt;
         const sunrise = data.sys.sunrise;
         const sunset = data.sys.sunset;

         // const day = "weatherImagebg_day";
         // const night = "weatherImagebg_night";

         setIsDay(currentTime >= sunrise && currentTime < sunset);  // true = day , false = night

         setWeatherData({
            temparature : Math.floor(data.main.temp),
            humidity : data.main.humidity,
            location : data.name,
            windspeed : data.wind.speed,
            icon : icons
         })
      } catch (error) {
         setWeatherData(false);
         console.error("Error in fetching weather data");
      }
   }
   useEffect(()=>{
      Search("Nizamabad")
   },[])
    return(
      <Box sx={{ backgroundImage : `url(${isDay? weatherImagebg_day: weatherImagebg_night})` ,  width : "600" , height : "1900",backgroundPosition : "center" , backgroundSize : "cover"}}>
          <Box sx={{backgroundColor :"transparent", placeSelf : "center", padding : 5 , borderRadius : 5 , margin:15 , border:1 , color:"white" , animation:"none"}}>
          <Box sx={{display : "flex" , flexDirection : "row" , gap : 3 , justifyContent : "center"}}>
            <TextField value={city} onChange={(e)=>setCity(e.target.value)} label = "search here"  size = "small" sx={{backgroundColor : "white" , borderRadius : 1}}/> 
           <SearchIcon onClick={()=>Search(city)} sx={{fontSize : 20 , borderRadius : 50 , backgroundColor : "white" , padding : 1 , cursor : "pointer", color:"black" }}></SearchIcon>
          </Box>

         {weatherData?<>

         {weatherData.icon && (<Box 
          component="img"
          src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`} 
          sx={{width : 150 , height : 200 , paddingLeft : 6 }}/>)}
          

          <Typography sx={{paddingLeft: 10, fontSize : 45  ,  fontWeight : "bold" , color : "white"}}> {weatherData.temparature}°C </Typography>
          <Typography sx={{paddingLeft: 10, fontSize : 30   , color : "white"}}>{weatherData.location}</Typography>

            <Box sx={{display : "flex" , justifyContent : "space-between", paddingTop:10 , gap : 6}}> 
            
            <Box>
                <Box sx={{display : "flex" , flexDirection : "row", gap : 2 , color : "white" }}>

                <Box component="img" src={HumidityImage} sx={{width : 35 , height : 45 }}></Box>

                <Box sx={{display : "flex" , flexDirection : "column"}}> <Typography>{weatherData.humidity} % </Typography>
                <Typography>Humidity </Typography>
                </Box>
                </Box>
            </Box>
           

             <Box>
                <Box sx={{display : "flex" , flexDirection : "row", gap : 2 , color : "white" }}>
                <AirIcon sx={{width : 35 , height : 45 , color : "black" , backgroundColor : "white"}}/>
                <Box sx={{display : "flex" , flexDirection : "column"}}> <Typography>{weatherData.windspeed} km/h </Typography>
                <Typography>wind speed </Typography>
                </Box>
             </Box>
            
            
           
          </Box>
</Box>
         
         </>:<></>}
         
          
        
        </Box>
      </Box>
       
    )
 }