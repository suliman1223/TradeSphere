import React from 'react'

function LeftSection({
  imageURL, productName, productDescription, tryDemo, LearnMore, googlePlay, appStore
}) {
  return (
    <div className='container '>
      <div className='row'>
        <div className='col-6 p-5'>
          <img src={imageURL}/>
        </div>
        <div className='col-6 p-5 mt-5'>
          
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className='mt-2 -5'>
            <a href={tryDemo}>Try Demo</a>
          <a href={LearnMore} style={{marginLeft:"50px"}}>Learn More</a>
          </div>
          <div className='mt-3 p-3'>
            <a href={googlePlay}><img src="media/images/googlePlayBadge.svg"/></a>
          <a href={appStore}><img src="media/images/appstoreBadge.svg"/></a>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default LeftSection