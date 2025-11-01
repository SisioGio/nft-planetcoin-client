import React, { useState } from "react";
import { useMetaMask } from "./../MetaMaskContext"; // Import the useMetaMask hook

const MainNav = () => {
  const [isOpen, setIsOpen] = useState(false);
const { account, network, contract, isMetaMaskInstalled, connectMetaMask,contractData } = useMetaMask();
 
  return (
    <nav className="bg-black text-white p-4 shadow-xl fixed top-0 left-0 w-full z-50
    ">
      <div className="container mx-auto flex justify-between items-center">
    
      <div className="flex items-center gap-2 text-3xl font-bold text-gold tracking-wider hover:text-yellow-400 transition duration-300">
  <img 
    src={`${process.env.PUBLIC_URL}/assets/Logo_Planet_Coin-removebg-preview.png`} 
    alt="PlanetCoin Logo" 
    width={56} 
    height={56} 
    className="object-contain rounded-full shadow-[0_0_10px_#00ff00] filter drop-shadow-[0_0_15px_#00ff00]"
  />
  <h1 className="text-white neon-text">PlanetCoin</h1>
</div>


        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-white text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        {/* Nav Links */}
        <ul
          className={`absolute xl:static top-16 left-0 w-full xl:w-auto bg-black xl:flex xl:items-center xl:space-x-6 py-4 xl:py-0 px-4 xl:px-0 transition-all duration-500 ease-in-out transform ${
            isOpen ? "block translate-x-0" : "hidden "
          }`}
        >
          <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#home" className="hover:text-gold">Home</a>
          </li>
          <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#whitelist" className="hover:text-gold">Whitelist</a>
          </li>
          {/* <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#" className="hover:text-gold">Staking</a>
          </li> */}
          <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#dashboard" className="hover:text-gold">Dashboard</a>
          </li>
          <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#tokenomics" className="hover:text-gold">Tokenomics</a>
          </li>
          {/* <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#status" className="hover:text-gold">Status</a>
          </li> */}
          <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#presale-schedule" className="hover:text-gold">Presale Schedule</a>
          </li>
          {/* <li className="p-3 text-center  rounded-lg transition duration-300">
            <a href="#" className="hover:text-gold">White Paper</a>
          </li> */}

          {/* Connect Wallet Button */}
          <li className={`px-4 py-2 text-center  rounded-2xl text-white  transition duration-300 ${account? "bg-green-500 hover:bg-green-600":"bg-blue-500 hover:bg-blue-600"}`}>
            <a href="#" className="hover:underline"  onClick={connectMetaMask}> {account? "Connected":"Connect"}</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default MainNav;
