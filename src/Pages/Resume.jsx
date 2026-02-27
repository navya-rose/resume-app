import React from 'react'
import { Link } from 'react-router-dom'
import { IoDocumentTextOutline } from "react-icons/io5";
import { MdOutlineSimCardDownload } from "react-icons/md";
import { Button } from '@mui/material';



function Resume() {
  return (
    <div>
      <div className='row my-5 d-flex justify-content-evenly text-center'>
        <h3 className='text-center my-5'>Create a job-winning Resume in minutes</h3>
        <div className='col-4 border shadow p-5 text-center'>
          <IoDocumentTextOutline className='fs-1 my-2 text-primary' />
          <h4>Add your information</h4>
          <p>Add pre-written example to each section</p>
          <h5>step 1</h5>
        </div>
        <div className='col-4 border shadow p-5 text-center'>
          <MdOutlineSimCardDownload className='fs-1 my-2 text-primary' />
          <h4>Download your resume</h4>
          <p>Download and start applying</p>
          <h5>step 2</h5>

        </div>
        <Link to={'/form'}>
          <Button sx={{ backgroundColor: "rgb(28, 52, 230)" }} variant="contained" className='my-5'>Let's Start</Button>
        </Link>
      </div>


    </div>
  )
}

export default Resume
