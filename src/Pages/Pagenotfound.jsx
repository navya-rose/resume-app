import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'



function Pagenotfound() {
  return (
    <div className='p-5'>
      <div className='d-flex justify-content-center'>
        <img src="https://i.pinimg.com/originals/a3/59/56/a35956ec9f42082d3eeee4ba1b506060.gif"
          alt="" style={{ height: "400px", width: "500px" }} />
      </div>
      <div className='text-center'>
        <h2 className='p-2'>Page Not Found</h2>
        <p className='p-2'>Sorry, we couldn't find the page</p>
        <Link to={'/'}>
          <Button sx={{ backgroundColor: "rgb(11, 71, 174)" }} variant="contained">Back to Home</Button>
        </Link>

      </div>
    </div>
  )
}

export default Pagenotfound
