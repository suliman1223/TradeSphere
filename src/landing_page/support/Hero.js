import React from "react";

function Hero() {
  return (
    <div className="container-fluid" id="supportHero">
      <div className="container">
        <div className="p-5" id="supportWrapper">
          <h4>Support Portal</h4>
          <h6><a href="#" style={{ color: "white" }}>Track tickets</a></h6>
        </div>
        <div className="row p-5">
          <div className="col-6 p-5">
            <h3 style={{color:"white"}} >Search for an answer and browser help topics to create a ticket</h3>
            <input placeholder="E.enter a details about your FAQ,s and QNA and others......." className="mt-4 mb-2" style={{borderRadius:"10px",width:"100%",height:"50px",padding:"20px 50px",fontSize:"20px",border:"none"}} />
            <br/>
            <a href="" style={{ color: "white" }}>track account opeining</a>
            <a href="" style={{ color: "white" }}>track account activation</a>
            <a href="" style={{ color: "white" }}>track account verification</a>
            <a href="" style={{ color: "white" }}>Kite user manual</a>
          </div>

          <div className="col-6 p-5">
            <h3 style={{color:"white"}}>Featured</h3>
            <ol style={{ color: "white" }}>
              <li>
                <a href="" style={{ color: "white" }}>track account opeining</a>
              </li>
              <li>
                <a href="" style={{ color: "white" }}>track account activation</a>
              </li>


            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;