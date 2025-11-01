import React from 'react';
import { motion } from 'framer-motion';

const PreSaleInfo = ({ preSaleIsActive, contractAddress }) => {
  if (!preSaleIsActive) return null;

  return (
    <div className="relative w-full max-w-6xl mx-auto my-20 p-4">
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="relative bg-black bg-opacity-80 rounded-3xl overflow-hidden backdrop-filter backdrop-blur-lg">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-blue-500" />
        
        <motion.div 
          className="p-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-blue-400 mb-8">
            PlanetCoin Presale: Join the Green Revolution
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoCard icon="🔍" title="Audit Completed" description="Ensuring your trust and security" />
            <InfoCard icon="🌿" title="\$PTC Now Live" description="Be part of the eco-friendly future" />
            <InfoCard icon="🔒" title="Transparency Guaranteed" description="Your investment, fully visible" />
            <InfoCard icon="🚀" title="Stake & Earn" description="Grow with sustainable rewards" />
          </div>
          
          <div className="mt-10 text-center">
            <p className="text-gray-300 mb-4">Add to your wallet:</p>
            <motion.div 
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 rounded-full p-1"
              whileHover={{ scale: 1.05 }}
            >
              <p className="bg-black px-4 py-2 rounded-full font-mono text-sm text-white">
                {contractAddress}
              </p>
            </motion.div>
          </div>
          
          <motion.button 
            className="mt-10 bg-gradient-to-r from-green-400 to-blue-500 text-black font-bold py-4 px-8 rounded-full text-lg w-full md:w-auto md:mx-auto block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Claim Your \$PTC Tokens Now
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

const InfoCard = ({ icon, title, description }) => (
  <motion.div 
    className="bg-gradient-to-br from-green-400 to-blue-500 p-0.5 rounded-lg"
    whileHover={{ scale: 1.05 }}
  >
    <div className="bg-black p-4 rounded-lg h-full">
      <div className="text-4xl mb-2">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  </motion.div>
);

export default PreSaleInfo;