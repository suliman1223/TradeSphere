import React from 'react'

function Stats() {
    return (
        <div className='container p-5'>
            <div className='row p-5'>
                <div className='col-6 p-5'>
                    <h1 className='mb-5 fs-2'>Trust with Confidance</h1>
                    <h2 className='fs-4'>Customer-first always</h2>
                    <p className='text-muted'>Thats why 1.3 crore plus customers trusting our platform with 3.5+ crores dollars of investments.</p>
                      <h2 className='fs-4'>No Spam or Gimmicks</h2>
                    <p className='text-muted'> Flat ₹20 per order (or lower, depending on the trade) for intraday and F&O, regardless of trade size.his makes it cost-effective for both beginners and active traders.</p>
                      <h2 className='fs-4'>The Trading Universe</h2>
                    <p className='text-muted'>Thats why 1.3 crore plus customers trusting our platform with 3.5+ crores dollars of investments.</p>
                      <h2 className='fs-4'>Do Better with Money</h2>
                    <p className='text-muted'>Thats why 1.3 crore plus customers trusting our platform with 3.5+ crores dollars of investments.</p>
                </div>
                <div className='col-6 p-5'>
                    <img src='media/images/ecosystem.png' alt="statsImage" style={{ width: "96%" }} />
                    <div className='text-center'>
                        <a href='#' className='mx-5' style={{textDecoration:"none"}}>Explore Our Products 🡢</a>
                        <a href='#' style={{textDecoration:"none"}}>Try Kite Demo</a>
                    </div>
                </div>
                
            </div>
        </div>
    )
}

export default Stats