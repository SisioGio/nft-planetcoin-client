import React, { useState } from "react";
import { useMetaMask } from "./../MetaMaskContext"; // Import the useMetaMask hook

function Nav() {
  const { account, network, contract, isMetaMaskInstalled, connectMetaMask,contractData } = useMetaMask();
 





  return (
   <div className="container-fluid bg-black text-white">
   <nav class="navbar navbar-expand-lg ">
  <div class="container"> 
    <a class="navbar-title" href="#">PlanetCoin</a> 
    
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
      <ul class="navbar-nav">
        <li class="nav-item active">
          <a  href="#">Home </a>
        </li>
        <li class="nav-item">
          <a  href="#">The Mission</a>
        </li>

        <li class="nav-item">
          <a  href="#">Staking</a>
        </li>
        <li class="nav-item">
          <a  href="#">Action to Earn!</a>
        </li>

        <li class="nav-item">
          <a  href="#">Tokenomics</a>
        </li>
        <li class="nav-item">
          <a  href="#">How to buy</a>
        </li>
        <li class="nav-item">
          <a  href="#">White Paper</a>
        </li>
        {account? <button className='web-btn-connect' >Connected</button>: <button className='web-btn-connect' onClick={connectMetaMask}>Connect</button>}
        
        

      </ul>
    </div>
  </div>
</nav>

    
   </div>
  );
}

export default Nav;
