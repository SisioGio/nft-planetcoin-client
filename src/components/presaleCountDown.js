import React, { useState, useEffect } from 'react';
import { useMetaMask } from "./MetaMaskContext";
import { convertGweiToEth } from '../utils/web3Utils';
import BuyTokensComponent from './buyTokensComponent';
const PresaleCountdown = () => {
    
    const { account,contract,contractData } = useMetaMask();
   
    var {
        publicSaleTokens = 0,
        preSaleEndTime = 0,
        initialPrice = 0,
        regularSalePrice = 0,
        presaleIsActive = false,
        minUnstakingPeriod = 0,
        stakingRewardFrequency = 0,
        whitelist_capacity = 0,
        whiteListDiscount = 0,
        minTokensToBuy = 0,
        minStakingAmount = 0,
        preSaleStartTime = 0,
        preSaleTokens = 0,
        stepDuration = 0,
        preSaleStepsInfo = [],
        priceIncrease = 0,
            priceIncreasePercentage = 0,
            saleState = 'NA',
            currentStep = 0,
            nextPreSaleStep = 0,
            nextStepPrice=0,

      } = contractData ?? {};
      


  
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const currentStepIndex =  preSaleStepsInfo.findIndex(step => now >= step.startTime && now < step.endTime);
      
      if (currentStepIndex !== -1) {
        // setCurrentStep(currentStepIndex);
        const secondsLeft = preSaleStepsInfo[currentStepIndex].endTime - now;
        
        
        setTimeLeft({
          days: Math.floor(secondsLeft / (60 * 60 * 24)),
          hours: Math.floor((secondsLeft % (60 * 60 * 24)) / (60 * 60)),
          minutes: Math.floor((secondsLeft % (60 * 60)) / 60),
          seconds: Math.floor(secondsLeft % 60)
        });
      } else if (preSaleStepsInfo.length>0 && now < preSaleStepsInfo[0].startTime) {
        // setCurrentStep(-1);
        const secondsLeft = preSaleStepsInfo[0].startTime - now;
        setTimeLeft({
          days: Math.floor(secondsLeft / (60 * 60 * 24)),
          hours: Math.floor((secondsLeft % (60 * 60 * 24)) / (60 * 60)),
          minutes: Math.floor((secondsLeft % (60 * 60)) / 60),
          seconds: Math.floor(secondsLeft % 60)
        });
      } else {
        // setCurrentStep(preSaleStepsInfo.length);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [contractData]);

  if(!contractData){
    return <span></span>
  }
  if(!presaleIsActive && preSaleStepsInfo.length > 0){
    return(
       <div className="relative  z-20 bg-black bg-opacity-70 text-yellow-400 p-8 rounded-lg shadow-lg text-center max-w-lg mx-auto my-8 neon-border">
      <h2 className="text-3xl font-light mb-6">Presale starts in</h2>
      <div className="flex justify-center gap-4 mb-6">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="bg-yellow-400 bg-opacity-10 p-3 rounded-lg">
            <span className="text-3xl font-light">{value}</span>
            <span className="text-xs uppercase block mt-1">{unit}</span>
          </div>
        ))}
      </div>
      <p className="text-xl mb-6 font-light">
        Starting Price: ETH {convertGweiToEth(initialPrice)}
        {currentStep < preSaleStepsInfo.length - 1 && (
          <> | Final Price: ETH {convertGweiToEth(regularSalePrice)}</>
        )}
      </p>
      <button className="bg-green-400 text-black font-light py-2 px-6 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg">
        Join the whitelist to earn PTC
      </button>
    </div>
    )
    

  }
  if (!presaleIsActive) {
    return (
      <div className="bg-black bg-opacity-70 text-yellow-400 p-8 rounded-lg shadow-lg text-center max-w-lg mx-auto my-8 neon-border">
        <h2 className="text-3xl font-light mb-4">Presale Coming Soon</h2>
        <p className="text-xl italic">Stay tuned for our upcoming presale event!</p>
      </div>
    );
  }

  if (currentStep === preSaleStepsInfo.length) {
    return (
      <div className="bg-black bg-opacity-70 text-yellow-400 p-8 rounded-lg shadow-lg text-center max-w-lg mx-auto my-8 neon-border">
        <h2 className="text-3xl font-light mb-4">Public Sale is open</h2>
        <button className="bg-green-400 text-black font-light py-2 px-6 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg">
        Buy Now
      </button>
      </div>
    );
  }

  return (
    <div className="relative  z-20 bg-black bg-opacity-70  text-yellow-400 p-8 rounded-lg shadow-lg text-center max-w-lg mx-auto my-8 neon-pulse">
      <h1 className="text-3xl  mb-6 font-bold">{saleState} [{currentStep.toString()}/{preSaleStepsInfo.length.toString()}]</h1>
      <h2 className="text-xl font-light mb-6">Next Price Increase In</h2>
      <div className="flex justify-center gap-4 mb-2">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="bg-yellow-400 bg-opacity-10 p-3 rounded-lg">
            <span className="text-3xl font-light">{value}</span>
            <span className="text-xs uppercase block mt-1">{unit}</span>
          </div>
        ))}
      </div>
       <small>Next Price: {nextStepPrice} (+{priceIncreasePercentage})</small>
      <BuyTokensComponent
      presaleIsActive={presaleIsActive}
      preSaleEndTime={preSaleEndTime}
  minTokensToBuy={minTokensToBuy}
  publicSaleTokens={publicSaleTokens}
  preSaleTokens={preSaleTokens}
  whiteListDiscount={whiteListDiscount}
      
      />
      {/* <p className="text-xl mb-6 font-light">
        Current Price: ETH {convertGweiToEth(preSaleStepsInfo[currentStep].price)}
        {currentStep < preSaleStepsInfo.length - 1 && (
          <> | Next Price: ETH {convertGweiToEth(preSaleStepsInfo[currentStep + 1].price)}</>
        )}
      </p>
      <button className="bg-green-400 text-black font-light py-2 px-6 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg">
        Participate Now
      </button> */}
    </div>
  );
};

export default PresaleCountdown;