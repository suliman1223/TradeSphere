import React from 'react'
import Hero from './Hero'
import LeftSection from './LeftSection'
import RightSection from './RightSection'
import Universe from './Universe'

function ProductPage() {
  return (
    <div>
        <Hero/>
        <LeftSection imageURL="media/images/kite.png" productName="Kite" productDescription="Our ultra fast flagship trading platformstreaming with market data and advance charts and with elegant UI and more. Enjoy the kite seamlesly over you Android Phone and IOS Devices." tryDemo=""LearnMore="" googlePlay="" appStore="" />

        <RightSection imageURL="media/images/console.png" productName="Console" productDescription="The central dashboard of your Zerodha account. Gain inside to your trades and investment with-in the depth reports and visualization."  LearnMore=""/>
         <LeftSection imageURL="media/images/coin.png" productName="Coin" productDescription="Buy direct mutual funds online, comission free delivered direclty to your Demat account. Enjoy the investment Experience on your Android and IOS devices direclty." tryDemo=""LearnMore="" googlePlay="" appStore="" />
         <RightSection imageURL="media/images/kiteconnect.png" productName="Kite Connect API" productDescription="The central dashboard of your Zerodha account. Gain inside to your trades and investment with-in the depth reports and visualization."  LearnMore=""/>
          <LeftSection imageURL="media/images/varsity.png" productName="Varsity" productDescription="An easy to grasp market strategy and buying a product seamlesly. Enjoy the kite seamlesly over you Android Phone and IOS Devices." tryDemo=""LearnMore="" googlePlay="" appStore="" />
          <Universe/>
           


    </div>
  )
}

export default ProductPage