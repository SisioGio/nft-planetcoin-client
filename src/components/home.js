import React from 'react';
import { motion } from 'framer-motion';
import PresaleCountdown from './presaleCountDown';

const HomePageIntro = ({ contractData }) => {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white" id='home'>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={`${process.env.PUBLIC_URL}/assets/home-bg.jpg`} 
          alt="PlanetPool Coin" 
          className="w-full h-full object-cover opacity-50"
        />
      </div>
      
      {/* Floating Animations */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-24 h-24 md:w-32 md:h-32 bg-green-500 rounded-md mix-blend-screen filter blur-xl opacity-50"
        animate={{ scale: [0.4, 1, 0.4], rotate: [0, 90, 0] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-24 h-24 md:w-32 md:h-32 bg-yellow-500 rounded-md mix-blend-screen filter blur-xl opacity-50"
        animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
      />
      
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-24 flex flex-col md:flex-row items-center">
        {/* Left Section */}
        <motion.div 
          className="w-full md:w-1/2 text-center md:text-left"
          animate={{ opacity: [1, 1, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">PLANET COIN</h1>
          <p className="text-lg md:text-2xl mb-4">Join PlanetCoin: Earn, Stake, and Make a Difference!</p>
          <p className="text-sm md:text-lg mb-8 text-gray-300">
            A unique cryptocurrency ecosystem where your actions count towards earning rewards and shaping a better future.
          </p>
          
          <motion.button
            className="bg-green-400 text-black px-6 md:px-8 py-2 md:py-3 rounded-full text-sm md:text-lg font-semibold block mb-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            
          >
            <a href='/#whitelist'>Join the Whitelist and Earn 500 Tokens!</a>
          </motion.button>

          <motion.button
            className="bg-yellow-500 text-black px-6 md:px-8 py-2 md:py-3 rounded-full text-sm md:text-lg font-semibold block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href='/#story'>Learn More About Action to Earn</a>
          </motion.button>
        </motion.div>
        
        {/* Right Section (Logo) */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-12 md:mt-0 relative">
          <img 
            src={`${process.env.PUBLIC_URL}/assets/Logo_Planet_Coin-removebg-preview.png`} 
            alt="PlanetPool Coin"
            className="w-48 md:w-96 h-auto neon-border logo-border"
          />
        </div>
      </div>
      
      {/* Countdown Timer */}
      <PresaleCountdown contractData={contractData} />
    </div>
  );
};

export default HomePageIntro;
