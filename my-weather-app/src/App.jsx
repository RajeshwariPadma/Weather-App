import React from "react";
import Box from "@mui/material/Box";
import { Weather } from "./Componets/Weather";


function App(){
  return(
    <Box  
   sx={{display : "grid"  }}

    >
      <Weather/>
    </Box>
  )
}

export default App;