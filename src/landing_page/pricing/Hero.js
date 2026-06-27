import React from 'react'

function Hero() {
  return (
    <div className='container  mb-5 '>
      <div className='row text-center mt-5 p-3 border-bottom'>
        <h1>Pricing</h1>
        <h3 className='text-muted fs-5 mt-3 mb-5'>Free equity investment and flat PKR20 traday and F&O trades.</h3>
      </div>

      <div className='row mt-5 p-3 mb-5 text-center'>
        <div className='col-4 p-5'>
          <img src='media/images/pricingEquity.svg' />
          <h3>Free equity delivery</h3>
          <p className='text-muted'>All equity delivery investments (NSE,BSE),
            are absolutely free--PKR 0 brokage.
          </p>
        </div>
        <div className='col-4 p-5'>
          <img src='media/images/intradayTrades.svg' />
          <h3>Intraday and F&O trades</h3>
          <p className='text-muted'>Flat RS. PKR 20 or 30 % is off.
          </p>


        </div>
        <div className='col-4 p-5'>
           <img src='media/images/pricingEquity.svg'/>
          <h3>Free Delivery Services</h3>
          <p className='text-muted'>All equity delivery investments (NSE,BSE),
            are absolutely free--PKR 0 brokage.
          </p>

        </div>


      </div>
    </div>
  )
}

export default Hero