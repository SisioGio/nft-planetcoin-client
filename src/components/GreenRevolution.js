import React from 'react';
import { motion } from 'framer-motion';

const GreenRevolution = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto my-20 p-4">
      <motion.div 
        className="absolute inset-0 bg-green-500 opacity-10 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          borderRadius: ["50%", "30%", "50%"]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="relative bg-gradient-to-br from-green-900 to-green-700 rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <motion.div 
          className="p-8 md:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-green-300 mb-8">
            🌱 The Green Revolution is Here 🌍
          </h2>
          
          <div className="space-y-6 text-green-100">
            <p className="text-lg md:text-xl text-center">
              With PlanetCoin, every member of our "GreenFlock" community has the power to shape our ecological future.
            </p>
            
            <div className="bg-green-800 bg-opacity-50 rounded-xl p-6 shadow-inner">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">EcoDAO: Your Voice, Your Action</h3>
              <p className="text-lg">
                At the heart of EcoDAO, you earn rewards through our Action-to-Earn system every time you make your voice heard and your actions seen.
              </p>
            </div>
            
            <motion.div 
              className="text-center text-2xl font-bold text-yellow-400"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💚 With $PTC, change starts with you!
            </motion.div>
          </div>
          
          <motion.button 
            className="mt-10 bg-yellow-400 hover:bg-yellow-300 text-green-900 font-bold py-4 px-8 rounded-full text-lg w-full md:w-auto md:mx-auto block transition duration-300 ease-in-out transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Join the GreenFlock Today
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default GreenRevolution;