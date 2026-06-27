import React from 'react'

function Universe() {
  return (
     <div className='container mb-5'>
      <div className='row text-center'>
        <h1>The Trading Zerodha Universe</h1>
        <p>Extend your trading and investment experience even further with
          partner platforms.
        </p>
        <div className='col-4 p-3 mt-3'>
          <img src='media/images/smallcaseLogo.png'/>
          <p className='text-small text-muted'>Thematic investment platform</p>
        </div>
        <div className='col-4 p-3 mt-3'>
           <img src='media/images/sensibullLogo.svg' style={{width:"180px"}} />
           <p className='text-small text-muted'>Sensibull platform</p>
        </div>
        <div className='col-4 p-3 mt-3'>
           <img src='media/images/zerodhaFundhouse.png' style={{width:"150px"}}/>
           <p className='text-small text-muted'>Thematic investment platform</p>
        </div>
         <div className='col-4 p-3 mt-3'>
          <img src='media/images/goldenpiLogo.png'/>
          <p className='text-small text-muted'>Thematic Golden Investments</p>
        </div>
        <div className='col-4 p-3 mt-3'>
           <img src='media/images/dittoLogo.png' style={{width:"100px"}}/>
           <p className='text-small text-muted'>Insurance policy</p>
        </div>
        <div className='col-4 p-3 mt-3'>
           <img src='media/images/streakLogo.png' style={{width:"100px"}}/>
           <p className='text-small text-muted'>Algo& Strategy platform</p>
        </div>

        <button className='p-3 btn btn-primary fs-5 mb-5 mt-5' style={{width:"20%", margin:"0 auto"}}>Signup now</button>

        
      </div>
    </div>
  )
}

export default Universe