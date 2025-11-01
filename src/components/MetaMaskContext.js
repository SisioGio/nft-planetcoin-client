import React, { createContext, useState, useEffect, useContext ,useRef } from "react";
import Web3 from "web3";
import data from './static_contract_data.json'
// Define the MetaMask context
const MetaMaskContext = createContext();

// The contract ABI and address (replace with your contract details)
const contractAddress = data.contractAddress; // Replace with your contract address
const contractABI = require("./../PlanetCoin.json")

// Create the provider component
export const MetaMaskProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [network, setNetwork] = useState(null);
  const [contract, setContract] = useState(null);
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);
  const [contractData,setContractData]=useState(null)
  const [web3, setWeb3] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const prevAccountRef = useRef(null);
  const [staticData,setStaticData]= useState(null)
  // Check if MetaMask is installed on page load
  useEffect(() => {
    const checkWalletConnection = async () => {
        if (window.ethereum) {
        
         
            try {
                const web3Instance = new Web3(window.ethereum);
                setWeb3(web3Instance);

                const accounts = await window.ethereum.request({ method: 'eth_accounts' });
                
                if (accounts.length > 0) {
                  console.log(`✅ Found account: ${accounts[0]}`);
                    const instance = new web3Instance.eth.Contract(contractABI, contractAddress);
                    setContract(instance);
                    setAccount(accounts[0]);
                    prevAccountRef.current = accounts[0];
                } else {
                    console.log("❌ No accounts found.");
                    setAccount(null);
                }
            } catch (error) {
                console.error("Error checking wallet connection:", error);
            }
        } else {
            console.log("No Metamask wallet found.");
            setIsMetaMaskInstalled(false);
        }
    };

    checkWalletConnection();

    // Listen for account changes
    const handleAccountsChanged = (newAccounts) => {
      
        if (newAccounts.length > 0) {
            console.log("Account changed to " + newAccounts[0]);
            setAccount(newAccounts[0]);
            
            // Update contract instance with new account
            const web3Instance = new Web3(window.ethereum);
            const instance = new web3Instance.eth.Contract(contractABI, contractAddress);
            setContract(instance);
        } else if (newAccounts.length === 0) {
          console.log("❌ Account disconnected");
          setAccount(null);
          prevAccountRef.current = null;
      }
    };

    
    window.ethereum?.on("accountsChanged", handleAccountsChanged);


    return () => {
        // window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
        // clearInterval(interval);
    };
}, [account, window.ethereum]);



  
  const connectMetaMask = async () => {
    if (!window.ethereum) {
      alert("MetaMask is not installed!");
      return;
    }

    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);

      const networkId = await window.ethereum.request({ method: "net_version" });

      const instance = new web3.eth.Contract(contractABI, contractAddress);
      setContract(instance);
     
    } catch (error) {
      console.error("MetaMask connection error:", error);
    }
  };

  function getSaleDetails(preSaleStepsInfo) {
    const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
  
    if (!preSaleStepsInfo || preSaleStepsInfo.length === 0) {
      return {
        state: "PRESALE NOT STARTED",
        currentPreSaleStep: null,
        nextPreSaleStep: null,
        nextStepPrice: null,
        priceIncrease: null,
        currentPrice: null,
      priceIncreasePercentage: null
      };
    }
  
    const firstStep = preSaleStepsInfo[0];
    const lastStep = preSaleStepsInfo[preSaleStepsInfo.length - 1];
  
    // PRESALE ANNOUNCED (First step not started yet)
    if (currentTime < firstStep.startTime) {
      return {
        state: "PRESALE ANNOUNCED",
        currentPrice: null,
        currentPreSaleStep: null,
        nextPreSaleStep: firstStep,
        nextStepPrice: firstStep.price,
        priceIncrease: null,
      priceIncreasePercentage: null
      };
    }
  
    // PUBLIC SALE (Last step already ended)
    if (currentTime >= lastStep.endTime) {
      return {
        state: "PUBLIC SALE",
        currentPreSaleStep: null,
        nextPreSaleStep: null,
        nextStepPrice: null,
        priceIncrease: null,
        
      priceIncreasePercentage: null
      };
    }
  
    // PRESALE IN PROGRESS (Find current and next step)
    let currentPreSaleStep = null;
    let nextPreSaleStep = null;
    let priceIncrease = null;
  let priceIncreasePercentage = null;
    for (let i = 0; i < preSaleStepsInfo.length; i++) {
      const step = preSaleStepsInfo[i];
  
      if (currentTime >= step.startTime && currentTime <= step.endTime) {
        currentPreSaleStep = i;
        nextPreSaleStep = preSaleStepsInfo[i + 1] || null;
        if (nextPreSaleStep) {
          console.log(nextPreSaleStep)
          priceIncrease = Number(nextPreSaleStep.price) - Number(step.price);
          console.log(step.price)
          priceIncreasePercentage = ((priceIncrease / Number(step.price)) * 100).toFixed(2); // Round to 2 decimal places
        }

        break;
      }
    }
  
    return {
      state: "PRESALE IN PROGRESS",
    currentPreSaleStep,
    nextPreSaleStep,
    nextStepPrice: nextPreSaleStep ? nextPreSaleStep.price : null,
    priceIncrease,
    priceIncreasePercentage: nextPreSaleStep ? `${priceIncreasePercentage}%` : null
    };
  }


  const fetchContractData = async () => {

    
    const {preSaleStepsInfo,
      contractAddress,
      symbol,
      totalSupply,
      regularSalePrice,
      whitelist_capacity,
      minStakingAmount,
      stakingRewardRate,
      
      minUnstakingPeriod,
        stakingRewardFrequency,
        stepDuration,
        referralTokenReward,
        minTokensToBuy,
        whiteListDiscount,
        preSaleTokens,
        publicSaleTokens,
        teamTokens,
        stakingRewardTokens,
        ecoSystemGrowthTokens,
        liquidityPoolTokens,
        partnerShipsTokens,
        reserveFundTokens
      
    }=data
    const saleInfo = getSaleDetails(preSaleStepsInfo)
    // Destructure the saleInfo object to get required values
    const {
      state: saleState,
      currentPreSaleStep: currentStep,
      nextPreSaleStep,
      nextStepPrice,
      priceIncrease,
      priceIncreasePercentage
    } = saleInfo;
    
   // Create a new object with updated data
  const updatedData = {
    ...data, // Spread the existing data
    saleState, // Add or update saleState
    currentStep, // Add or update currentStep
    nextPreSaleStep, // Add or update nextPreSaleStep
    nextStepPrice, // Add or update nextStepPrice
    priceIncrease, // Add or update priceIncrease
    priceIncreasePercentage // Add or update priceIncreasePercentage
  };

    setStaticData(updatedData)

    if (!contract) return;

    try {
        const methods = [
            "owner",
        ];

        // Fetch data in parallel
        const results = await Promise.all(
            methods.map((method) => contract.methods[method]().call())
        );

        // Fetch address-dependent values separately
        var [isWhiteListed, referralCounter, referralReward,referralAccounts,balanceOf] = await Promise.all([
            contract.methods.isWhiteListed().call({ from: account }),
            contract.methods.referralCounts(account).call({ from: account }),
            contract.methods.calculateReferralReward().call({ from: account }),
            contract.methods.referrals(account).call({from:account}),
            contract.methods.balanceOf(account).call({from:account})
        ]);

     
        
        

        // Update state with fetched data
        setContractData(prevState => ({
            ...prevState,
            ...Object.fromEntries(methods.map((method, index) => [method, results[index].toString()])),
            isWhiteListed,
            referralCounter,
            referralReward,
            referralAccounts,
            
            balanceOf,
            
        }));
        console.log("Getting contract data")
        

    } catch (error) {
        console.error("Error fetching contract data:", error);
    }
};

  useEffect(()=>{
    fetchContractData();

    


  },[contract])

  return (
    <MetaMaskContext.Provider
      value={{
        account,
        network,
        contract,
        isMetaMaskInstalled,
        connectMetaMask,
        contractData,
        staticData
        
        
      }}
    >
      {children}
    </MetaMaskContext.Provider>
  );
};

// Custom hook to access the MetaMask context
export const useMetaMask = () => useContext(MetaMaskContext);
