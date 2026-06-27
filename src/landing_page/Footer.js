import React from 'react'

function Footer() {
  return (
    <footer style={{backgroundColor:"rgb(250,250,250)"}}>    
    <div className='container border-top'>
        <div className='row mt-5'>
            <div className='col'>
                <img src='media/images/logo.svg' style={{width:"50%"}}/>
                <p className='mt-2'>&copy; 2026-2032 Online Trading, Broker platform. All rights reserved.</p>
                <div className='mt-3'>
                    <a href='' className='tag fs-4 p-2'><i class="fa-brands fa-facebook"></i></a>
                    <a href='' className='tag fs-4 p-2'><i class="fa-brands fa-tiktok"></i></a>
                    <a href='' className='tag fs-4 p-2'><i class="fa-brands fa-instagram"></i></a>
                    <a href='' className='tag fs-4 p-2'><i class="fa-brands fa-whatsapp"></i></a>
                    <a href='' className='tag fs-4 p-2'><i class="fa-brands fa-twitter"></i></a>
                </div>

            </div>
            <div className='col'>
                <p>Company</p>
                <a href="" className='tag'>About</a>
                <br/>
                 <a href="" className='tag'>Product</a>
                <br/>
                 <a href="" className='tag'>pricing</a>
                <br/>
                 <a href="" className='tag'>Refferal Programs</a>
                <br/>
                 <a href="" className='tag'>Careers</a>
                <br/>
                 <a href="" className='tag'>Press & Media</a>
                <br/>
                 <a href="" className='tag'>Zerodha.tech</a>
                <br/>
            </div>
            <div className='col'>
                <p>Support</p>
                 <a href="" className='tag'>Contact</a>
                <br/>
                 <a href="" className='tag'>Support Portal</a>
                <br/>
                 <a href="" className='tag'>Z-connect blog</a>
                <br/>
                 <a href="" className='tag'>List of charges</a>
                <br/>
                 <a href="" className='tag'>Download & resources</a>
                <br/>
            </div>
            <div className='col'>
                <p>Account</p>
                 <a href="" className='tag'>Open Account</a>
                <br/>
                 <a href="" className='tag'>Funds transfer</a>
                <br/>
                 <a href="" className='tag'>60-Days Challenge</a>
                <br/>
            </div>
        </div>
        <div className='mt-5'>
            <p className='fs-6 muted' style={{fontSize:"10px"}}>
                Trading on the Zerodha platform provides investors and traders with a modern, fast, and cost-effective way to participate in the stock market. Zerodha is one of India's leading discount brokerage platforms, offering access to multiple financial markets, including equities, futures and options (F&O), commodities, currencies, mutual funds, exchange-traded funds (ETFs), bonds, and initial public offerings (IPOs).
            </p>
            <p className='fs-6 muted'>
                hrough its intuitive web and mobile application, traders can monitor live market prices, analyze stocks using advanced charting tools and technical indicators, place buy and sell orders in real time, and manage their investment portfolio from a single dashboard. The platform is designed to deliver quick order execution, a clean user interface, and reliable performance, making it suitable for both beginners and experienced traders. One of Zerodha's biggest advantages is its low-cost brokerage model, which helps traders reduce transaction costs while maximizing potential returns. In addition to trading, Zerodha provides comprehensive portfolio analytics, profit and loss reports, tax statements, and risk management tools that help users make informed financial decisions.
            </p>
            <p>
                The platform also offers educational resources through Varsity, enabling users to learn about stock markets, technical analysis, fundamental analysis, derivatives, and investment strategies. With strong security features, seamless account management, real-time notifications, and support for various order types such as market, limit, stop-loss, and GTT (Good Till Triggered) orders, Zerodha has become a trusted platform for millions of investors. Its technology-driven ecosystem empowers users to invest, trade, track market movements, and build long-term wealth efficiently while enjoying a smooth and transparent trading experience.
            </p>
        </div>
    </div>
    </footer>
  )
}

export default Footer