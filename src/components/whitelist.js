import React, { useState, useEffect } from "react";
import { useMetaMask } from "./MetaMaskContext";
import { FaCopy, FaCheckCircle, FaExclamationTriangle,FaWallet, FaLink, FaUserCheck, FaShareAlt, FaCoins, FaTrophy } from "react-icons/fa";
import ReferralRewardMinter from "./ReferralRewardMinter";
import axios from 'axios'
function WhiteList() {
  const { account, contract, contractData,staticData } = useMetaMask();
  const [isWhiteListed,setIsWhiteListed] = useState(false)
  const [refCounter,setRefCounter] = useState(0)
  const [refLink, setReferralLink] = useState("");
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loading,setLoading] = useState(false)
  const {saleState} = staticData||{}
  const signUpForWhitelist = async (refLink) => {
    if (!contract || !account) return;

    try {
      if (refLink) {
        await contract.methods.signUpForWhitelistWithReferral(refLink).send({ from: account });
      } else {
        await contract.methods.signUpForWhitelist().send({ from: account });
      }
      setIsWhiteListed(true);
      setError(null);
    } catch (error) {
      console.error("Error signing up for whitelist:", error.message || error);
      setError(error.message || 'Unknown error occurred');
    }
  };


  const signUpForWhiteListApi = async (refLink)=>{
    setLoading(true)
    try{
        const response = await axios.post('https://ucb1ezvzx2.execute-api.eu-central-1.amazonaws.com/prod/whitelist',{'walletAddress':account,'referralAddress':refLink})
        console.log(response)
        setIsWhiteListed(true)
    } catch(err){
      console.log(err)
    }
    setLoading(false)
  }

  const getReferralCounter = async ()=>{
   
    try{
        const response = await axios.get(`https://ucb1ezvzx2.execute-api.eu-central-1.amazonaws.com/prod/whitelist?referralAddress=${account}`)
        console.log(response)
        setRefCounter(response.data.count)
    } catch(err){
      console.log(err)
    }
   

  }


  const checkIfWhiteListed = async ()=>{
   
    try{
        const response = await axios.get(`https://ucb1ezvzx2.execute-api.eu-central-1.amazonaws.com/prod/whitelist?check_address=${account}`)
        console.log(response)
        setIsWhiteListed(response.data.whitelisted)
    } catch(err){
      console.log(err)
    }
   

  }
  const handleInputChange = (event) => {
    setReferralLink(event.target.value);
  };

  const referralLink = `${window.location.origin}?ref=${account}`;

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const refParam = urlParams.get("ref");
    setReferralLink(refParam || "");
    getReferralCounter()
    checkIfWhiteListed()
    // setIsWhitelisted(contractData?.isWhiteListed);
  }, [ account]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const HowItWorks = () => {
    const steps = [
      { icon: <FaWallet className="text-green-400 text-4xl" />, title: "Connect Wallet", desc: "Securely link your crypto wallet to our platform." },
      { icon: <FaLink className="text-yellow-400 text-4xl" />, title: "Enter Referral Link", desc: "If you have a referral link, paste it into the designated field." },
      { icon: <FaUserCheck className="text-blue-400 text-4xl" />, title: "Sign Up", desc: "Click the 'Sign Up for Whitelist' button to join." },
      { icon: <FaShareAlt className="text-purple-400 text-4xl" />, title: "Get Your Link", desc: "Once whitelisted, receive your unique referral link." },
      { icon: <FaCoins className="text-orange-400 text-4xl" />, title: "Earn Tokens", desc: "For each successful referral, earn 500 PTC tokens." },
      { icon: <FaTrophy className="text-red-400 text-4xl" />, title: "Maximize Rewards", desc: "The more you refer, the greater your earnings!" }
    ];
  
    return (
      <div className="mb-8">
       
        <div className="space-y-2">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center space-x-6 bg-gray-800 p-2 rounded-lg shadow-lg">
              <div className="flex-shrink-0">{step.icon}</div>
              <div>
                <h4 className="text-xl font-semibold text-white">{step.title}</h4>
                <p className="text-gray-300">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };


  return (
    <section id="whitelist" className="bg-black py-20 text-white">
    <div className="container mx-auto px-4 max-w-3xl">
      {/* Title */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-green-400 mb-12">
        🌱 PTC Whitelist Program
      </h2>

      {/* How It Works Component */}
      <HowItWorks />

      {/* Whitelisted View */}
      {isWhiteListed ? (
        <div className="space-y-8">
          {/* Success Alert */}
          <div className="bg-green-600 text-white p-4 rounded-lg flex items-center shadow-lg">
            <FaCheckCircle className="mr-3 text-2xl" />
            <span className="text-lg font-semibold">
              You're successfully whitelisted! 🎉
            </span>
          </div>

          {/* Referral Stats */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-4 text-green-300">Your Referral Stats</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-gray-400">Referral Count</p>
                <p className="text-3xl font-bold">{refCounter}</p>
              </div>
              <div>
                <p className="text-gray-400">PTC per Referral</p>
                <p className="text-3xl font-bold">500</p>
              </div>
              <div>
                <p className="text-gray-400">Total Earned</p>
                <p className="text-3xl font-bold">{refCounter * 500} PTC</p>
              </div>
            </div>
          </div>

          {/* Referral Sharing */}
          <div>
            <p className="text-lg font-medium mb-2">📤 Share your referral link:</p>
            <div className="flex">
              <input
                type="text"
                value={referralLink}
                readOnly
                className="flex-grow p-3 text-black rounded-l-lg text-lg outline-none"
              />
              <button
                className={`px-6 py-3 rounded-r-lg text-lg font-semibold transition-colors ${
                  copied ? "bg-green-500" : "bg-blue-500 hover:bg-blue-600"
                }`}
                onClick={copyToClipboard}
              >
                {copied ? <FaCheckCircle /> : <FaCopy />}
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Not Whitelisted View
        <div className="space-y-6">
          <p className="text-xl text-center text-gray-200 font-light">
            Join the PlanetCoin whitelist and earn tokens by referring friends! 🚀
          </p>

          {/* Wallet Connected */}
          {account ? (
            <>
              {/* Referral Input */}
              <div>
                <label className="block mb-1 text-gray-300 text-sm">Have a referral link?</label>
                <input
                  type="text"
                  value={refLink}
                  onChange={handleInputChange}
                  className="w-full p-3 text-black rounded-md text-lg"
                  placeholder="Paste referral wallet address (optional)"
                />
              </div>

              {/* Sign Up Button */}
              <button
                disabled={loading}
                className={`w-full ${
                  !loading
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-gray-600 cursor-not-allowed"
                } text-white px-6 py-3 rounded-lg text-lg font-semibold transition-colors`}
                onClick={() => signUpForWhiteListApi(refLink)}
              >
                {loading ? "Submitting..." : "Sign Up for Whitelist"}
              </button>
            </>
          ) : (
            <div className="text-center text-lg font-semibold text-red-400">
              🔌 Please connect your wallet to continue.
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="mt-4 p-3 bg-red-600 text-white rounded-lg flex items-start gap-3 text-sm">
              <FaExclamationTriangle className="text-xl" />
              <span>{error}</span>
            </div>
          )}
        </div>
      )}
    </div>
  </section>
  );
}

export default WhiteList;