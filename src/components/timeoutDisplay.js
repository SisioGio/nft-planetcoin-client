import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaDollarSign, FaRocket, FaChartLine, FaEthereum } from 'react-icons/fa';
import { convertGweiToEth, convertTimestampToDHMS, formatDate } from './../utils/web3Utils';

const TimeoutDisplay = ({ currentStep, totalSteps, currentPrice, nextPrice, endTime, stepDuration, contractStatus }) => {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const end = new Date(endTime);
      const difference = end - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft('');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  const priceIncrease = ((nextPrice / currentPrice - 1) * 100).toFixed(2);

  return (
    <motion.div
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-2 md:p-4 lg:p-6  rounded-2xl shadow-2xl mb-10  "
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
        <StepProgress currentStep={currentStep} totalSteps={totalSteps} contractStatus={contractStatus} />
        <PriceComparison currentPrice={convertGweiToEth(currentPrice)} nextPrice={convertGweiToEth(nextPrice)} priceIncrease={priceIncrease} />
      </div>

      <CountdownTimer timeLeft={timeLeft} />

      <motion.div
        className="mt-8 bg-gray-800 rounded-xl p-6 shadow-inner"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-green-400">Next Step Preview</h3>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <FaClock className="text-yellow-400 mr-2" />
            <span className="text-sm sm:text-base text-gray-300">Duration: {convertTimestampToDHMS(stepDuration)}</span>
          </div>
          <div className="flex items-center">
            <FaEthereum className="text-green-400 mr-2" />
            <span className="text-lg sm:text-xl font-bold text-white">{convertGweiToEth(nextPrice)} ETH</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const StepProgress = ({ currentStep, totalSteps, contractStatus }) => (
  <div className="bg-gray-800 rounded-xl p-6 shadow-inner">
    <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-blue-400">{contractStatus}</h3>
    <div className="relative pt-1">
      <div className="flex mb-2 items-center justify-between">
        <div>
          <span className="text-xs sm:text-sm font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
            Step {currentStep} of {totalSteps}
          </span>
        </div>
        <div className="text-right">
          <span className="text-xs sm:text-sm font-semibold inline-block text-blue-600">
            {Math.round((currentStep / totalSteps) * 100)}%
          </span>
        </div>
      </div>
      <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
        <motion.div
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
          transition={{ duration: 1 }}
        />
      </div>
    </div>
  </div>
);

const PriceComparison = ({ currentPrice, nextPrice, priceIncrease }) => (
  <div className="bg-gray-800 rounded-xl p-6 shadow-inner">
    <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-green-400">Price Increase</h3>
    <div className="flex justify-between items-center">
      <div className="text-center">
        <p className="text-gray-400 mb-1">Current</p>
        <p className="text-2xl sm:text-3xl font-bold text-white">{currentPrice} ETH</p>
      </div>
      <FaChartLine className="text-3xl sm:text-4xl text-green-500 mx-4" />
      <div className="text-center">
        <p className="text-gray-400 mb-1">Next</p>
        <p className="text-2xl sm:text-3xl font-bold text-green-400">{nextPrice} ETH</p>
      </div>
    </div>
    <p className="text-center mt-4 text-lg sm:text-xl font-semibold text-yellow-400">+{priceIncrease}%</p>
  </div>
);

const CountdownTimer = ({ timeLeft }) => {
  if (!timeLeft) return <p className="text-2xl sm:text-3xl text-center text-red-500 font-bold">Time's up!</p>;

  return (
    <div className="grid grid-cols-4 gap-4 mt-8">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <motion.div
          key={unit}
          className="bg-gray-800 rounded-lg p-1 md:p-2 lg:p-4 text-center shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <motion.span
            className="text-xl sm:text-5xl font-bold text-white block mb-2 text-wrap"
            key={value}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {value}
          </motion.span>
          <span className="text-gray-400 text-xs sm:text-base  md:text-lg lg:text-xl text-wrap">{unit.toUpperCase()}</span>
        </motion.div>
      ))}
    </div>
  );
};

export default TimeoutDisplay;
