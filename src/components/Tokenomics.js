import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { motion } from 'framer-motion';

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const TokenomicsChart = () => {
  const tokenomicsData = [
    { category: 'Team & Development', allocation: 10, tokens: 1000000000, color: '#4CAF50' },
    { category: 'Presale', allocation: 10, tokens: 1000000000, color: '#2196F3' },
    { category: 'Public Sale', allocation: 20, tokens: 2000000000, color: '#FFC107' },
    { category: 'Staking & Rewards', allocation: 25, tokens: 2500000000, color: '#9C27B0' },
    { category: 'Ecosystem Growth', allocation: 10, tokens: 1000000000, color: '#FF5722' },
    { category: 'Liquidity Pool', allocation: 10, tokens: 1000000000, color: '#00BCD4' },
    { category: 'Partnerships', allocation: 5, tokens: 500000000, color: '#795548' },
    { category: 'Reserve Fund', allocation: 10, tokens: 1000000000, color: '#607D8B' },
  ];

  const chartData = {
    labels: tokenomicsData.map(item => item.category),
    datasets: [
      {
        data: tokenomicsData.map(item => item.allocation),
        backgroundColor: tokenomicsData.map(item => item.color),
        borderColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const tokens = tokenomicsData[context.dataIndex].tokens;
            return [
              `${label}: ${value}%`,
              `Tokens: ${tokens.toLocaleString()}`,
              `Value: $${(tokens * 0.01).toLocaleString()}` // Assuming \$0.01 per token
            ];
          }
        }
      },
      datalabels: {
        color: '#FFFFFF',
        formatter: (value, ctx) => {
          return `${value}%`;
        },
        font: {
          weight: 'bold',
          size: 14
        }
      }
    },
    rotation: -90,
    cutout: '40%',
    animation: {
      animateScale: true,
      animateRotate: true
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto my-20 p-4" id='tokenomics'>
      <motion.div 
        className="absolute inset-0 bg-green-500 opacity-10 rounded-full"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="relative bg-gradient-to-br from-green-900 to-blue-900 rounded-3xl overflow-hidden shadow-2xl p-8 md:p-12">
        
        <h3 className="text-2xl font-bold mb-6 text-center text-green-400">PlanetCoin Tokenomics</h3>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12">
          <motion.div 
            className="w-full md:w-1/2 max-w-md relative flex justify-center"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Doughnut data={chartData} options={chartOptions} />
            
          </motion.div>
          
          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-green-500">
                  <th className="py-2 text-green-300">Category</th>
                  <th className="py-2 text-green-300">Allocation</th>
                  <th className="py-2 text-green-300">Tokens</th>
                </tr>
              </thead>
              <tbody>
                {tokenomicsData.map((item, index) => (
                  <motion.tr 
                    key={index}
                    className="border-b border-green-800"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <td className="py-2 text-green-100">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                        {item.category}
                      </div>
                    </td>
                    <td className="py-2 text-yellow-400">{item.allocation}%</td>
                    <td className="py-2 text-blue-300">{item.tokens.toLocaleString()}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TokenomicsChart;