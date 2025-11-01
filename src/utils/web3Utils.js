// utils.js
import { ethers } from "ethers";

export const convertGweiToEth = (gwei) => {
  return ethers.utils.formatUnits(gwei, "gwei");
};

export const formatDate = (date) => {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }) + " " + date.toLocaleTimeString("en-GB", { hour12: false });
};
export const convertTimestampToDateTime = (timestamp) => {
    if (!timestamp) return "Invalid timestamp";
  
    const date = new Date(timestamp * 1000); // Convert seconds to milliseconds
  
    const options = {
      day: "2-digit",
      month: "short", // "MMM" format (e.g., Jan, Feb)
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false, // Use 24-hour format
    };
  
    return date.toLocaleString("en-GB", options).replace(",", ""); // Format and remove comma
  };

  export const convertTimestampToDHMS = (timestamp) => {
    if (!timestamp || timestamp < 0) return "Invalid timestamp";
  
    const days = Math.floor(timestamp / (24 * 3600)); // Convert seconds to days
    const hours = Math.floor((timestamp % (24 * 3600)) / 3600); // Remaining hours
    const minutes = Math.floor((timestamp % 3600) / 60); // Remaining minutes
    const seconds = timestamp % 60; // Remaining seconds
  
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };