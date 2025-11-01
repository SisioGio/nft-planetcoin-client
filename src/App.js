import React ,{useEffect} from "react";
import { useMetaMask } from "./components/MetaMaskContext"; // Import the useMetaMask hook
import { FaTwitter, FaFacebook, FaLinkedin, FaInstagram, FaArrowUp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import MainNav from "./components/nav/mainNav";
import Dashboard from "./components/dashboard";

import HomePageIntro from "./components/home";
import PlanetCoinIntro from "./components/PlanetCoinIntro";

import StoryTimeline from "./components/Story";
import GrowthRoadmap from "./components/GrowthRoadMap";
import WhiteList from "./components/whitelist";
import { useLocation } from "react-router-dom";
import { initGA, trackPageView } from "./analytics";


function App() {
  const { contractData } = useMetaMask();

  const location = useLocation();

  useEffect(() => {
    initGA();
  }, []);

  


  return (
    <div className="flex flex-col min-h-screen " id='main-container'>
  
    
    <MainNav/>

    <main className="flex-grow  " style={{'margin-top':"80px"}}>

      <HomePageIntro contractData={contractData}/>

      <div className="h-18 md:h-36 lg:h-56"></div>
      <WhiteList/>

      <div className="h-18 md:h-36 lg:h-56"></div>
      <PlanetCoinIntro/>
    {/*  <div className="h-18 md:h-36 lg:h-56"></div> */}
      {/* <PreSaleInfo preSaleIsActive={true} contractAddress={"dddd"}  /> */}
      {/*  <div className="h-18 md:h-36 lg:h-56"></div> */}
      {/* <GreenRevolution/> */}
       <div className="h-18 md:h-36 lg:h-56"></div>
      <StoryTimeline/>
       <div className="h-18 md:h-36 lg:h-56"></div>
      <GrowthRoadmap/>
       <div className="h-18 md:h-36 lg:h-56"></div>
      {/* <TokenomicsChart/> */}
     
    


   <Dashboard/>

    {/* <WhiteList/> */}

    </main>

    {/* Footer */}
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white text-center py-8">
  <div className="container mx-auto px-6">
 
   {/* <div className="flex justify-center items-center mb-6 space-x-6">

      <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
        <FaTwitter className="text-2xl" />
      </a>
      <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
        <FaFacebook className="text-2xl" />
      </a>
      <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
        <FaLinkedin className="text-2xl" />
      </a>
      <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
        <FaInstagram className="text-2xl" />
      </a>
    </div> */}

    {/* Copyright */}
    <p className="text-sm sm:text-base">
      &copy; 2025 <span className="font-semibold text-green-400">CoinOfThePlanet</span>. All rights reserved.
    </p>
  </div>

  {/* Scroll to Top Button */}
  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
    <a href="#top" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
      <motion.div whileHover={{ y: -5 }} className="text-3xl">
        <FaArrowUp />
      </motion.div>
    </a>
  </div>
</footer>

  </div>
  );
}

export default App;
