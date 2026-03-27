import { Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'

const FormData = () => {
  var[data,setData]=useState({fname:"",place:"",age:""})
  const inputHandler=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
    console.log(data)
  }
  return (
    <div>
      <br />
      <Typography variant='h3'>Welcome to the Form</Typography><br />
      <TextField variant='outlined' label="Name" name='fname' value={data.fname} onChange={inputHandler}/><br /><br />
      <TextField variant='outlined' label="Place" name='place' value={data.place} onChange={inputHandler}/><br /><br />
      <TextField variant='outlined' label="Age" name='age' value={data.age} onChange={inputHandler}/><br /><br />
      <Button variant='contained'>Submit</Button>
    </div>
  )
}

export default FormData