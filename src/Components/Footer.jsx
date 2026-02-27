import React from 'react'

function Footer() {
  return (
    <div>
      <footer>
        <div className=' text-center text-light' style={{ backgroundColor: "rgb(11, 71, 174)"}}>
          <div className='p-4'>
            <h3 className='fw-bolder my-2 p-3'>Contact Us</h3>
            <p><i class="fa-solid fa-envelope"></i> resumebuilding@gmail.com</p>
            <p><i class="fa-solid fa-phone"></i>9876987698</p>
            <p>Contact With Us</p>
            <div className='d-flex justify-content-center'>
              <div><i class="fa-brands fa-whatsapp"></i></div>
              <div><i class="fa-brands fa-instagram"></i></div>
              <div><i class="fa-brands fa-linkedin"></i></div>

            </div>

          </div>

        </div>
      </footer>
    </div>
  )
}

export default Footer
