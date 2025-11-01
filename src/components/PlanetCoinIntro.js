import React from 'react';
import { motion } from 'framer-motion';

const PlanetCoinIntro = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto my-20 p-4">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-green-400 to-blue-500 rounded-full opacity-70"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 15, -15, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <motion.div 
        className="relative bg-black bg-opacity-80 rounded-3xl overflow-hidden backdrop-filter backdrop-blur-lg p-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1 
          className="text-2xl lg:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-400 to-blue-500 mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
        The Green Currency of the Future! 🌱
        </motion.h1>
        
        <h2 className="text-lg lg:text-2xl font-bold text-center text-green-400 mb-8">
          PlanetCoin, the cryptocurrency that PUTS NATURE FIRST!
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <FeatureCard 
            icon="🗳️"
            title="Vote and Earn"
            description="Support ecological initiatives and earn rewards through our Action-to-Earn platform."
          />
          <FeatureCard 
            icon="🌿"
            title="Green Movement"
            description="Join the movement for a greener planet and make a real impact with your investments."
          />
          <FeatureCard 
            icon="💰"
            title="Presale Opportunity"
            description="Get in early during our presale phase and maximize your potential returns."
          />
          <FeatureCard 
            icon="🚀"
            title="Sustainable Growth"
            description="Invest in a future where financial growth and environmental preservation go hand in hand."
          />
        </div>
        
        <motion.button 
          className="mt-8 bg-gradient-to-r from-green-400 to-blue-500 text-black font-bold py-4 px-8 rounded-full text-basis lg:text-lg w-full md:w-auto md:mx-auto block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <a href='\#whitelist'>Invest in a sustainable future with PTC! 🌿🚀</a>
        </motion.button>
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <motion.div 
    className="bg-gradient-to-br from-yellow-400 via-green-400 to-blue-500 p-0.5 rounded-lg"
    whileHover={{ scale: 1.05 }}
  >
    <div className="bg-black p-6 rounded-lg h-full">
      <div className="text-lg lg:text-4xl mb-4">{icon}</div>
      <h3 className="text-base lg:text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm md:text-basis lg:text-lg text-gray-300">{description}</p>
    </div>
  </motion.div>
);

export default PlanetCoinIntro;