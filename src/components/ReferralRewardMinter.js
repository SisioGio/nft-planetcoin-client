import React, { useState, useEffect } from 'react';
import { FaCoins, FaSpinner } from 'react-icons/fa';

function ReferralRewardMinter({ contract, account,contractData,saleState }) {
  const [rewardAmount, setRewardAmount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  useEffect(() => {
    if (contract && account) {
      fetchRewardAmount();
    }
  }, [contract, account]);

  const fetchRewardAmount = async () => {
    try {
        console.log("Calculating amount")
      const amount = await contract.methods.calculateReferralReward().call({ from: account });
      console.log({amount})
      setRewardAmount(amount);
    } catch (err) {
      console.error("Error fetching reward amount:", err);
      setError("Failed to fetch reward amount");
    }
  };

  const mintReward = async () => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await contract.methods.mintReferralReward().send({ from: account });
      setSuccess("Referral reward minted successfully!");
      setRewardAmount(0);
    } catch (err) {
      console.error("Error minting reward:", err);
      setError(err.message || "Failed to mint reward");
    } finally {
      setIsLoading(false);
    }
  };
 
  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg max-w-100 mx-auto mt-6">
      
      <h2 className="text-2xl font-bold text-green-400 mb-4">Mint Referral Reward</h2>
      <p>Remember, you can claim your reward only if you have purchase some of our tokens! </p>
      <span>Your're current balance is {contractData?.balanceOf} {contractData?.symbol}</span>
      <div className="mb-6">
        <p className="text-lg text-gray-300">Current Reward:</p>
        <p className="text-3xl font-bold text-white flex items-center">
          <FaCoins className="text-yellow-400 mr-2" />
          {rewardAmount} {contractData?.symbol}
        </p>
      </div>
    
      <button
        onClick={mintReward}
        // disabled={1}
        disabled={contractData?.balanceOf == 0  ||  saleState=='PRESALE NOT STARTEDS' || rewardAmount <= 0 || isLoading || true}
        className={`w-full py-3 px-4 rounded-lg text-white font-semibold flex items-center justify-center transition-colors ${
          saleState!='PRESALE NOT STARTEDS' && rewardAmount > 0 && !isLoading && contractData?.balanceOf >0
            ? 'bg-green-500 hover:bg-green-600'
            : 'bg-gray-600 cursor-not-allowed'
        }`}
      >
        {isLoading ? (
          <>
            <FaSpinner className="animate-spin mr-2" />
            Minting...
          </>
        ) : (
          'Mint Reward'
        )}
      </button>
      
     
      
      {rewardAmount <= 0 && saleState!=='PRESALE NOT STARTEDS' && (
        <p className="text-yellow-400 mt-2">No rewards available to mint.</p>
      )}
      
      {error && (
        <div className="mt-4 p-3 bg-red-500 text-white rounded-lg break-words whitespace-normal text-xs">
          {error}
        </div>
      )}
      
      {success && (
        <div className="mt-4 p-3 bg-green-500 text-white rounded-lg">
          {success}
        </div>
      )}
    </div>
  );
}

export default ReferralRewardMinter;