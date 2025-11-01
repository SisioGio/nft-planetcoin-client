import React, { useEffect, useState } from "react";
import { FaClock, FaPercent, FaLock, FaCalendarAlt,  FaDollarSign,FaCheckCircle, FaHourglassHalf } from "react-icons/fa";
import {convertGweiToEth,convertTimestampToDHMS,formatDate} from './../utils/web3Utils'


function PreSaleSteps({preSaleStepsInfo}) {
  const [currentTimestamp, setCurrentTimestamp] = useState(Math.floor(Date.now() / 1000));
  
  
      useEffect(() => {
  
      const timer = setInterval(() => {
        const now = Date.now();
        setCurrentTimestamp(now)
  
      }, 1000);
  
      return () => clearInterval(timer);
    
    }, []);


  return (
   
    preSaleStepsInfo && preSaleStepsInfo.length > 0 ? (
        <div className="space-y-6">
          {preSaleStepsInfo.map((step, index) => {
            const stepStart = step.startTime * 1000;
            const stepEnd = step.endTime * 1000;

            let status, statusColor, statusIcon;
            if (currentTimestamp  > stepEnd) {
              status = "Completed";
              statusColor = "text-gray-400";
              statusIcon = <FaCheckCircle className="text-red-400 text-1xl" />;
            } else if (currentTimestamp  >= stepStart && currentTimestamp  <= stepEnd) {
              status = "Active";
              statusColor = "text-green-300";
              statusIcon = <FaHourglassHalf className="text-green-400 text-2xl animate-pulse" />;
            } else {
              status = "Upcoming";
              statusColor = "text-blue-400";
              statusIcon = <FaHourglassHalf className="text-blue-400 text-1xl" />;
            }

            return (
              <div
  key={index}
  className={`p-6 rounded-lg shadow-lg border-l-8 transition-all duration-300 
    ${status === "Active" ? "border-green-400 bg-gray-800" : ""} 
    ${status === "Completed" ? "border-gray-500 bg-gray-700 opacity-70" : ""} 
    ${status === "Upcoming" ? "border-blue-400 bg-gray-800" : ""}`}
>
  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
    {/* STEP */}
    <div className="flex items-center space-x-4">
      <h4 className="text-xl sm:text-2xl font-semibold text-white">Step {index + 1}</h4>
    </div>

    {/* STATUS */}
    <div className={`flex items-center ${statusColor}`}>
      {statusIcon}
      <span className="ml-2 text-sm sm:text-base">{status}</span>
    </div>
  </div>

  {/* Single row for all other info */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
   

    {/* Start Date */}
    <div className="flex items-center space-x-2">
      <FaCalendarAlt className="text-blue-400" />
      <span className="text-sm sm:text-base">{formatDate(new Date(stepStart))}</span>
    </div>

    {/* End Date */}
    <div className="flex items-center space-x-2">
      <FaClock className="text-yellow-400" />
      <span className="text-sm sm:text-base">{formatDate(new Date(stepEnd))}</span>
    </div>

    {/* Price */}
    <div className="flex items-center space-x-2">
      <FaDollarSign className="text-green-400" />
      <span className="text-sm sm:text-lg font-bold">{convertGweiToEth(parseFloat(step.price))} ETH</span>
    </div>
  </div>
</div>
            );
          })}
        </div>
      ) : (
        <div className="bg-gray-800 p-8 rounded-lg shadow-md text-center">
          <div className="animate-pulse">
            <svg
              className="w-16 h-16 mx-auto text-yellow-500 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
          </div>
          <p className="text-xl text-gray-300 mb-6">
            Information not available yet! Stay ready and follow us for updates.
          </p>
          <a
            href="https://discord.gg/yourserver"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
            Follow us on Discord
          </a>
        </div>
      )

     

  );
}

export default PreSaleSteps;
