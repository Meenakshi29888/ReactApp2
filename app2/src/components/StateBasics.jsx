import { Button, Typography } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {
  let name="Hari"
  var[fname,setfname]=useState("Meera");
  var[car,setcar]=useState("CR7");
  const nameChange=()=>{
    setfname("Afsal")
  }
  return (
    <div>
      <Typography variant='h3'>Welcome {name}</Typography>
      <Typography variant='h3'>Welcome {fname}</Typography>
      <Typography variant='h3'>Welcome {car}</Typography>
      <Button variant='contained' onClick={()=>{setfname("John")}}>Change</Button>
      <Button variant='outlined' onClick={nameChange}>Swap</Button>
    </div>
  )
}

export default StateBasics