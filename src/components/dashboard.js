import React, { useEffect, useState } from "react";
import { useMetaMask } from "./MetaMaskContext"; // Import the useMetaMask hook
import { FaCoins, FaUsers, FaChartLine, FaClock, FaPercent, FaLock, FaCalendarAlt, FaStepForward,FaArrowUp, FaDollarSign,FaCheckCircle, FaHourglassHalf } from "react-icons/fa";
import {convertGweiToEth,convertTimestampToDHMS,formatDate} from './../utils/web3Utils'
import WhiteList from "./whitelist";
import PreSaleHighlight from "./PreSaleHighlight";
import TimeoutDisplay from "./timeoutDisplay";
import PreSaleSteps from "./preSaleSteps";

function Dashboard() {
  const [currentTimestamp, setCurrentTimestamp] = useState(Math.floor(Date.now() / 1000));
  const { account,contract,staticData } = useMetaMask();
  const [timeLeft, setTimeLeft] = useState('');
  var {
    initialPrice=0,
    regularSalePrice=0,
    stakingRewardRate=0,
    presaleIsActive=false,
    minUnstakingPeriod=0,
    stakingRewardFrequency=0,
    whitelist_capacity=0,
    whiteListDiscount=0,
    minTokensToBuy=0,
    minStakingAmount=0,
    preSaleStartTime=null,
    preSaleSteps=0,
    preSaleTokens=0,
    saleState,
    currentStep=0,
    nextPreSaleStep,
    nextStepPrice=0,
    priceIncrease,
    priceIncreasePercentage,


    stepDuration=0,
    preSaleStepsInfo=[],
  } = staticData|| {};
  preSaleSteps=preSaleStepsInfo?.length
  preSaleStartTime = preSaleStepsInfo?.length>0?preSaleStepsInfo[0].startTime:null
  stepDuration=60*60*24*2

  

  const InfoCard = ({ title, value, icon }) => (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md">
      <div className="flex items-center mb-2">
        {icon}
        <h3 className="text-lg font-semibold ml-2">{title}</h3>
      </div>
      <p className="text-2xl font-bold text-green-400">{value}</p>
    </div>
  );

  const TokenAllocation = ({ label, percentage }) => (
    <div className="mb-2">
      <div className="flex justify-between mb-1">
        <span>{label } </span>
        <span>{percentage}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div
          className="bg-green-500 h-2.5 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );

  const PreSaleInfo = () => {
   
    return (
      <div className="mt-8 space-y-8" id="status">
<h3 className="text-4xl md:text-5xl font-extrabold text-center text-green-300 mb-12">
          PreSale Info
        </h3>

         {/* <TimeoutDisplay 
         contractStatus = {saleState}
            currentStep={currentStep}
            totalSteps={preSaleSteps}
            currentPrice={preSaleStepsInfo.length>0 ? preSaleStepsInfo[currentStep]?.price: 0} 
            nextPrice={nextStepPrice}
            timeLeft={timeLeft}
            endTime={preSaleStepsInfo.length>0 ? preSaleStepsInfo[currentStep]?.endTime*1000: 0} 
            stepDuration={stepDuration}
           
          /> */}
        {/* <h1 className="text-white">{currentStep}</h1> */}
      {/* <PreSaleHighlight 
      currentStep={currentStep} 
      totalSteps={preSaleStepsInfo.length} 
      currentPrice={preSaleStepsInfo && preSaleStepsInfo.length>0?preSaleStepsInfo[currentStep].price:0} 
      timeLeft={timeLeft}
      nextPrice={nextStepPrice} 
      endTime={preSaleStepsInfo && preSaleStepsInfo.length>0?preSaleStepsInfo[currentStep].endTime*1000:null}
   
      /> */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-xl shadow-2xl  mx-auto" id='presale-schedule'>
      
        
        <PreSaleSteps preSaleStepsInfo={preSaleStepsInfo}/>

      </div>
      
      </div>
    );
  };
  


  return (
   
    
  
    <div className="w-full lg:w-3/4 mx-auto bg-gradient-to-b from-gray-900 to-gray-900 text-white p-2 md:p-4 lg:p-8 space-y-14 md:space-y-20 lg:space-y-28">
      {/* DASHBOARD */}
      
      <div id="dashboard" className="px-4 py-8 sm:px-6 lg:px-8">

<h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-green-300 mb-8 sm:mb-12">
  PTC Dashboard
</h1>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 mb-10">
  <InfoCard
    title="Initial Price"
    value={`${convertGweiToEth(initialPrice)} ETH`}
    icon={<FaCoins className="text-yellow-400" />}
  />
  <InfoCard
    title="Regular Sale Price"
    value={`${convertGweiToEth(regularSalePrice)} ETH`}
    icon={<FaCoins className="text-yellow-400" />}
  />
  <InfoCard
    title="Staking Reward Rate"
    value={`${parseFloat(stakingRewardRate).toFixed(2)}%`}
    icon={<FaChartLine className="text-blue-400" />}
  />
  <InfoCard
    title="Whitelist Capacity"
    value={whitelist_capacity}
    icon={<FaUsers className="text-purple-400" />}
  />
  <InfoCard
    title="Whitelist Discount"
    value={`${parseFloat(whiteListDiscount).toFixed(2)}%`}
    icon={<FaPercent className="text-green-400" />}
  />
  <InfoCard
    title="Min Tokens to Buy"
    value={minTokensToBuy + " " + staticData?.symbol}
    icon={<FaCoins className="text-yellow-400" />}
  />
  <InfoCard
    title="Min Staking Amount"
    value={minStakingAmount + " " + staticData?.symbol}
    icon={<FaLock className="text-red-400" />}
  />
  <InfoCard
    title="Min Unstaking Period"
    value={`${minUnstakingPeriod / 60 / 60 / 24} days`}
    icon={<FaClock className="text-orange-400" />}
  />
  <InfoCard
    title="Staking Reward Frequency"
    value={`${stakingRewardFrequency / 60 / 60 / 24} days`}
    icon={<FaClock className="text-orange-400" />}
  />
  <InfoCard
    title="PreSale Start Date"
    value={preSaleStepsInfo.length > 0 ? new Date(preSaleStartTime * 1000).toLocaleString() : "TBD"}
    icon={<FaCalendarAlt className="text-blue-400" />}
  />
  <InfoCard
    title="PreSale Steps"
    value={preSaleStepsInfo.length > 0 ? preSaleStepsInfo.length : "TBD"}
    icon={<FaStepForward className="text-purple-400" />}
  />
  <InfoCard
    title="PreSale Tokens"
    value={preSaleTokens + " " + staticData?.symbol}
    icon={<FaCoins className="text-yellow-400" />}
  />
  <InfoCard
    title="Initial Price"
    value={initialPrice ? `ETH ${convertGweiToEth(initialPrice)}` : "TBD"}
    icon={<FaCoins className="text-green-400" />}
  />
  <InfoCard
    title="Final Sale Price"
    value={regularSalePrice ? `ETH ${convertGweiToEth(regularSalePrice)}` : "TBD"}
    icon={<FaCoins className="text-red-400" />}
  />
  <InfoCard
    title="Step Duration"
    value={preSaleStepsInfo.length > 0 ? `${convertTimestampToDHMS(stepDuration)}` : "TBD"}
    icon={<FaClock className="text-orange-400" />}
  />
</div>
</div>

      {/* END DASHBOARD */}
      {/* TOKENOMICS */}
      <div className="h-22" ></div>

      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-2 md:p-4 lg:p-6  rounded-2xl shadow-2xl mb-10  " id='tokenomics'>
        
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-green-300 mb-12">
          PTC Tokenomics
        </h2>
        <TokenAllocation label="Pre-sale Tokens" percentage={10} />
        <TokenAllocation label="Public Sale Tokens" percentage={20} />
        <TokenAllocation label="Team Tokens" percentage={10} />
        <TokenAllocation label="Staking Reward Tokens" percentage={25} />
        <TokenAllocation label="Ecosystem Growth Tokens" percentage={10} />
        <TokenAllocation label="Liquidity Pool Tokens" percentage={10} />
        <TokenAllocation label="Partnerships Tokens" percentage={5} />
        <TokenAllocation label="Reserve Fund Tokens" percentage={10} />
      </div>
      {/* END TOKENOMICS */}

      <PreSaleInfo/>

     

   
 
    


    </div>
     

  );
}

export default Dashboard;
