import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaClock, FaDollarSign, FaArrowUp, FaRocket } from 'react-icons/fa';
import {convertGweiToEth,convertTimestampToDHMS,formatDate} from './../utils/web3Utils'
const PreSaleHighlight = ({ currentStep, totalSteps, currentPrice, nextPrice, endTime,timeLeft }) => {

  useEffect(() => {
   
  }, [endTime]);

  const priceIncrease = ((nextPrice / currentPrice - 1) * 100).toFixed(2);

  return (
    <motion.div
      
      className="bg-gradient-to-r from-gray-900 to-gray-800 p-1 md:p-4 lg:p-6 rounded-xl shadow-2xl    mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        
        <div className="flex items-center space-x-2">
          <FaRocket className="text-yellow-400 text-xl" />
          <span className="text-white font-semibold">Step {currentStep}/{totalSteps}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
     
        <PriceCard label="Current Price" price={convertGweiToEth(currentPrice)} borderclass={'border-blue-600'} />
        <PriceCard label="Next Price" price={convertGweiToEth(nextPrice)} increase={priceIncrease}  borderclass={'border-green-600'}/>
      </div>
    </motion.div>
  );
};

const CountdownCard = ({ timeLeft }) => (
  <motion.div
    className="bg-gray-800 rounded-lg p-4 text-center shadow-inner border border-blue-500"
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <FaClock className="text-blue-400 text-2xl mx-auto mb-2" />
    <h3 className="text-lg font-semibold text-blue-400 mb-2">Time Remaining</h3>
    <AnimatePresence mode="wait">
      <motion.p
        key={timeLeft}
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 0 }}
        className="text-2xl font-bold text-white"
      >
        {timeLeft}
      </motion.p>
    </AnimatePresence>
  </motion.div>
);

const PriceCard = ({ label, price, increase,borderclass }) => (
  <motion.div
    className={`bg-gray-800 rounded-lg p-4 text-center shadow-inner border ${borderclass}`}
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <FaDollarSign className="text-green-400 text-2xl mx-auto mb-2" />
    <h3 className="text-lg font-semibold text-green-400 mb-2">{label}</h3>
    <p className="text-2xl font-bold text-white">{price} ETH</p>
    {increase && (
      <div className="flex items-center justify-center mt-2 text-yellow-400">
        <FaArrowUp className="mr-1" />
        <span>{increase}%</span>
      </div>
    )}
  </motion.div>
);

export default PreSaleHighlight;