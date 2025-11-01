import React from 'react';
import { motion } from 'framer-motion';

const StoryTimeline = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto my-20 p-4">
      <motion.div 
        className="absolute inset-0 bg-blue-500 opacity-10 rounded-full"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="relative bg-gradient-to-br from-blue-900 to-green-800 rounded-3xl overflow-hidden shadow-2xl p-8 md:p-12">
        <h2 className="text-xl lg:text-4xl md:text-5xl font-extrabold text-center text-blue-300 mb-8">
          The PlanetCoin Story
        </h2>
        
        <div className="space-y-8">
          <StorySegment 
            icon="🌍"
            title="A World at Risk"
            content="In the future, humanity realized that nature was the fundamental element for the world's survival. Forests, seas, and clean air were no longer considered infinite resources, but treasures to be protected at all costs."
          />
          
          <StorySegment 
            icon="💡"
            title="The Birth of PlanetCoin"
            content="Thus, PlanetCoin was born, a cryptocurrency that allowed anyone to vote for the most urgent environmental causes and earn rewards for their commitment."
          />
          
          <StorySegment 
            icon="🌱"
            title="Empowering Individuals"
            content="Thanks to this innovative platform, every person could directly contribute to the safeguarding of the planet."
          />
          
          <StorySegment 
            icon="🚀"
            title="A New Era Begins"
            content="PlanetCoin became the symbol of a new era, where people united forces to protect the Earth, the home of all."
          />
        </div>
        
        <motion.div 
          className="mt-12 text-center text-2xl font-bold text-yellow-400"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Join us in writing the next chapter of Earth's story!
        </motion.div>
      </div>
    </div>
  );
};

const StorySegment = ({ icon, title, content }) => (
  <motion.div 
  id='story'
  className="flex flex-col items-start space-y-4 sm:space-y-6 md:flex-row md:space-x-4 md:items-center md:space-y-0"
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  <div className="flex-shrink-0 w-8 md:w-12 md:h-12 bg-blue-500 rounded-full flex items-center justify-center text-2xl lg:text-5xl">
    {icon}
  </div>
  
  <div className="mt-4 md:mt-0">
    <h3 className="text-xl font-bold text-blue-300 mb-2">{title}</h3>
    <p className="text-green-100">{content}</p>
  </div>
</motion.div>

);

export default StoryTimeline;