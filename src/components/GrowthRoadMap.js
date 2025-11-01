import React from 'react';
import { motion } from 'framer-motion';

const GrowthRoadmap = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto my-10 p-4">
      <motion.div 
        className="absolute inset-0 bg-green-500 opacity-10 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 360, 0],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="relative bg-gradient-to-br from-green-900 to-blue-900 rounded-3xl overflow-hidden shadow-2xl pt-6 sm:p-8 md:p-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-green-300 mb-8 sm:mb-12">
          PlanetCoin Growth Roadmap
        </h2>
        
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-500 opacity-50"></div>
          <GrowthPhase 
  title="Phase 0: Community Genesis & Foundations"
  items={[
    "🌍 Laying the Roots: Phase 0 focuses on building a vibrant and aligned community before launch.",
    "✅ Green Security Audit: A comprehensive, third-party audit of the PlanetCoin smart contract to ensure transparency, sustainability, and safety for all participants.",
    "👥 Whitelist Onboarding & Referral Program: Early supporters can sign up and earn rewards by spreading the word through our referral links—help us grow the Flock!",
    "🧠 Smart Contract Finalization: Incorporate community feedback and finalize the presale + tokenomics smart contracts before mainnet deployment.",
    "📢 Global Awareness Campaign: Engaging educational and social campaigns to inform and rally environmental advocates worldwide.",
    "🔗 Discord & Twitter Challenges: Participate in quests and social contests to earn early recognition and PTC perks!",
    "🚀 Preparing for Launch: Wrapping up Phase 0 with transparency reports, AMAs, and the official presale start date announcement."
  ]}
/>


          <GrowthPhase 
            title="Phase 1: Root Establishment"
            items={[
              "✅ Green Security Audit: Rigorous checks on PTC contract for transparency and security.",
              "🌱 Whitelist and Self-Expansion: Earn tokens by inviting friends to join GreenFlock!",
              "🚀 Presale Launch: PlanetCoin comes to life, offering everyone a chance to invest in planet protection.",
              "📣 Global Call to Action: Worldwide campaign to engage people from every corner of the Earth."
            ]}
          />
          
          <GrowthPhase 
            title="Phase 2: Root Expansion"
            items={[
              "🌍 Green Community Growth: PlanetCoin's message spreads, strengthening our network of nature supporters.",
              "📢 Impact Amplification: Influencers promote $PTC, attracting more participants ready to vote and earn for the planet.",
              "🚀 Establishing in the Crypto World: $PTC becomes a symbol of change on Ethereum, empowering people to defend Earth."
            ]}
          />
          
          <GrowthPhase 
            title="Phase 3: Vegetative Growth"
            items={[
              "📈 Token Listing: PTC lands on global exchanges, ready for public trading and green revolution.",
              "🌱 Movement Expansion: PlanetCoin continues to grow, spreading its message and revolutionizing the crypto world.",
              "✅ Action-to-Earn Mechanism: Introduction of vote-to-earn system rewards active participation."
            ]}
          />
        </div>
      </div>
    </div>
  );
};

const GrowthPhase = ({ title, items }) => (
  <motion.div 
    className="relative z-10 mb-12 sm:mb-16 md:mb-20"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <div className="bg-green-800 bg-opacity-50 rounded-xl p-2 sm:p-6 shadow-lg ml-4 md:ml-0 md:mr-0 md:w-5/6 md:even:ml-auto">
      <h3 className="text-xl sm:text-2xl font-bold text-yellow-400 mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className="text-green-300 mr-2">{item.slice(0, 2)}</span>
            <span className="text-green-100">{item.slice(2)}</span>
          </li>
        ))}
      </ul>
    </div>
    {/* Hide the yellow dot on small screens */}
    {/* <div className="absolute top-6 left-0 md:left-1/2 w-6 h-6 bg-yellow-400 rounded-full transform -translate-x-1/2 border-4 border-green-900 hidden md:block"></div> */}
  </motion.div>
);

export default GrowthRoadmap;
