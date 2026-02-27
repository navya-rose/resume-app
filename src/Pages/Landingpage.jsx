import React from 'react'
import './landingpage.css';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';



function Landingpage() {
  return (
    <div>
      <section id='bgl'>
        <div className='row pt-5'>
          <div className='col-12 col-md-4'></div>
          <div className='col-12 col-md-4 box py-5 border rounded mt-5 text-center'>
            <h3>Designed  to get hired</h3>
            <h4>your skills,your story,your next job - all in one</h4>
            <Link to={'/resume-generator'}>
              <Button sx={{ backgroundColor: "rgb(11, 71, 174)" }} variant="contained"> Make your Resume</Button>

            </Link>

          </div>
          <div className='col-12 col-md-4'></div>
        </div>
      </section>


      <section className='p-5'>
        <h3 className='text-center fw-bolder'>Tools</h3>
        <div className='row'>
          <div className='col-12 col-md-6 p-5'>
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div >
          <div className='col-12 col-md-6'>
            <img src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
              alt="" width={'70%'} />
          </div>

        </div>

      </section>

      <section id='bg2'></section>

      <section>
        <div className='row p-5'>
          <h3 className='text-center my-3 fw-bolder'>Testimony</h3>
          <div className='col-12 col-md-6'>
            <h4>Trusted by professionals worldwide.</h4>
            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. 
              Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
            <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className='col-12 col-md-6'>
            <div className='row'>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              
            </div>
            <div className='row my-3'>
               <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
            </div>
            <div className='row'>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
              <div className='col-3'><img src="https://www.mtlsa.org/wp-content/uploads/2018/11/domestic-violence-861x1024.jpg" alt="" style={{width:"100px", height:"100px"}} /></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landingpage
