import React from 'react'

function Award() {
    return (
        <div className='container mt-5 mb-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='media/images/largestBroker.svg' />
                </div>
                <div className='col-6  p-5 mt-3'>
                    <h1>Largest Stock broker in KP</h1>
                    <p className='mb-5'>2 Million plus Clients were made a trus on our site to change there lives and they contribut over 15% retaikler order.</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>Features and Options</li>
                                <li>Commodity derivatives</li>
                                <li>Currency derrivatives</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                             <ul>
                                <li>Stock & IPO'S</li>
                                <li>Mutual Funds</li>
                                <li>Bomds & Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' style={{width:"90%"}}/>

                </div>
            </div>
        </div>
    )
}

export default Award