import React from 'react'

function RightSection({
  imageURL, productName, productDescription, LearnMore
}) {
  return (
    <div className='container '>
      <div className='row '>

        <div className='col-6 p-5 mt-5' >

          <h1 style={{marginTop:"140px"}}>{productName}</h1>
          <p>{productDescription}</p>

          <div className='mt-2 '>
            <a href={LearnMore} className='mx-5' style={{ textDecoration: "none" }}>Learn More 🡢</a>

          </div>


        </div>
        <div className='col-6 p-5'>
          <img src={imageURL} />
        </div>
      </div>
    </div>
  )
}

export default RightSection