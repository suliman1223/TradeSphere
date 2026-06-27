import React from 'react'

export default function Team() {
    return (
        <div className='container'>
            <div className='row p-5  border-top'>
                <div className='fs-2 text-center'>People</div>
            </div>
            <div className='row p-5  text-muted'>
                <div className='col-6 p-5 fs-6 text-center'>
                    <img src='media/images/SulaimanKhan.jpeg' alt='User Ceo' style={{borderRadius:"100%", width:"60%"}} />
                    <h4 className='mt-3'>Sulaiman Khan</h4>
                    <h6>Founder & CEO</h6>
                </div>
                <div className='col-6 p-5 fs-6'>
                <p>Sulaiman Khan is the Founder and CEO of the Zerodha Trading Platform (Project), a full-stack stock trading application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). Passionate about software engineering and financial technology, he designed this platform to provide users with a seamless and secure trading experience. The project demonstrates modern web development practices by integrating user authentication, portfolio management, real-time market data, stock watchlists, order placement, transaction history, and interactive financial charts into a single application. With a strong background in full-stack development, Sulaiman Khan aims to build scalable, user-friendly, and innovative fintech solutions that simplify online investing and trading. This project showcases his expertise in building enterprise-level applications, database management, RESTful APIs, responsive user interfaces, and secure authentication systems, reflecting his commitment to combining technology with finance to create impactful digital products.</p>
                </div>
            </div>
        </div>
    )
}
