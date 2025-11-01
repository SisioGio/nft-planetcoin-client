import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {  FaUserCheck } from 'react-icons/fa';
import { useMetaMask } from "./MetaMaskContext";
import {convertGweiToEth} from './../utils/web3Utils'
const BuyTokensComponent  = ({ 
  presaleIsActive, 
  preSaleEndTime, 
  minTokensToBuy, 
  publicSaleTokens, 
  preSaleTokens,
  whiteListDiscount
}) => {
  const { account, contract } = useMetaMask();
  const [amount, setAmount] = useState('');
  const [isWhitelisted, setIsWhitelisted] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [tokensToBuy, setTokensToBuy] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (account) {
      checkWhitelist();
      fetchCurrentPrice();
    }
  }, [account]);

  useEffect(() => {
    if (amount && currentPrice) {
      const tokens = (parseFloat(amount) / currentPrice) * (isWhitelisted ? (1 + whiteListDiscount) : 1);
      setTokensToBuy(Math.floor(tokens));
    } else {
      setTokensToBuy(0);
    }
  }, [amount, currentPrice, isWhitelisted]);

  const checkWhitelist = async () => {
    // Implement whitelist checking logic here
    // This is a placeholder - replace with actual contract call
    setIsWhitelisted(false);
  };

  const fetchCurrentPrice = async () => {
    try {
      
    //   const price = await contract.methods.calculatePrice(amount).call();
    const price = 0.0001
      // Check if price is valid
      console.log(price)
      setCurrentPrice(0.0001)
    // if (price._isBigNumber && !price.isZero()) {

    //     setCurrentPrice(price);
    //   } else {
    //     console.warn("Invalid price returned from contract:", price.toString());
    //     setCurrentPrice("N/A");
    //   }
    } catch (error) {
      console.error("Error fetching current price:", error);
      setError("Failed to fetch current price. Please try again.");
    }
  }
  

  const handleBuy = async () => {
    if (!account) {
      setError("Please connect your wallet first.");
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      
      const value = convertGweiToEth(amount);

      const tx = await contract.buyTokens({ value });
      await tx.wait();

      // Transaction successful
      setAmount('');
      fetchCurrentPrice(); // Refresh price after purchase
      // You might want to add a success message or trigger a refresh of user's token balance here
    } catch (error) {
      console.error("Error buying tokens:", error);
      setError(error.message || "Failed to buy tokens. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const isPublicSale = Date.now() > preSaleEndTime;
  const tokensLeft = isPublicSale ? publicSaleTokens : preSaleTokens;

  return (

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-black bg-opacity-70 p-8 rounded-xl shadow-lg max-w-md mx-auto "
      >
        <h2 className="text-3xl font-light text-yellow-400 mb-6 text-center">Buy PlanetCoin Tokens</h2>
        
        <div className="mb-6">
          <label className="block text-yellow-400 mb-2 font-light">Amount in ETH</label>
          <input
            type="number"
            min={0}
            value={amount}
            onChange={(e) => {
              const newValue = Math.max(0, Number(e.target.value)); // Ensure value is at least 0
              setAmount(newValue);
            }}
            className="w-full bg-gray-800 text-white p-3 rounded-lg border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="0.00000"
          />
        </div>
    
        <div className="mb-6 text-center">
        <p className="text-3xl font-light text-yellow-400">
    Current Price: <span className="font-medium">{"ETH "+ currentPrice}</span>
  </p>


  <p className="text-3xl font-light text-yellow-400">
    Tokens to Receive: <span className="font-medium">{tokensToBuy}</span>
  </p>
  {isWhitelisted && (
    <p className="text-green-400 flex items-center justify-center mt-2">
      <FaUserCheck className="mr-2" /> Whitelisted (+{whiteListDiscount * 100}% bonus)
    </p>
  )}
</div>
    
        <button
          onClick={handleBuy}
          disabled={!presaleIsActive || isLoading || !amount || tokensToBuy < minTokensToBuy || tokensToBuy > preSaleTokens}
          className={`w-full py-3 px-6 rounded-full text-black font-light text-lg transition-colors duration-300 ${
            presaleIsActive && !isLoading && amount && tokensToBuy >= minTokensToBuy && tokensToBuy <= preSaleTokens
              ? 'bg-green-400 hover:bg-yellow-400'
              : 'bg-gray-600 cursor-not-allowed'
          }`}
        >
          {isLoading ? 'Processing...' : 'Buy Tokens'}
        </button>
    
        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
    
        <div className="mt-6 text-sm text-gray-400 font-light text-center">
          <p>Minimum purchase: {minTokensToBuy} tokens</p>
          <p>{isPublicSale ? 'Public Sale' : 'Presale'} is active</p>
        </div>
      </motion.div>
  );
};

export default BuyTokensComponent;