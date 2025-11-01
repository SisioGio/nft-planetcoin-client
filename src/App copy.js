// Filename - App.js
// Importing modules
import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css";
import { Button, Card,CardText } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
const contractABI = require("./PlanetCoin.json")
const contractAddress = "0x73Cd5C7Ef91DA1B6537709cf0ac63BbB65713606";
function App() {
    // usetstate for storing and retrieving wallet details
    const [account, setAccount] = useState(null);
    const [balance, setBalance] = useState(0);
    const [contract, setContract] = useState(null);
    // Button handler button for handling a
    // request event for metamask
    const btnhandler = () => {
        // Asking if metamask is already present or not
        if (window.ethereum) {
            // res[0] for fetching a first wallet
            window.ethereum
                .request({ method: "eth_requestAccounts" })
                .then((res) =>
                    accountChangeHandler(res[0])
                );

                // Create a provider and signer
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      // Create contract instance
      const contractInstance = new ethers.Contract(contractAddress, contractABI, signer);
      setContract(contractInstance);
        } else {
            alert("install metamask extension!!");
        }
    };

    const getOwner = async () => {
      if (contract) {
        const owner = await contract.owner();
        alert(`The owner of the contract is: ${owner}`);
      }
    };

    // getbalance function for getting a balance in
    // a right format with help of ethers
    const getbalance = (address) => {
        // Requesting balance method
        window.ethereum
            .request({
                method: "eth_getBalance",
                params: [address, "latest"],
            })
            .then((balance) => {
                // Setting balance
                setBalance(ethers.utils.formatEther(balance),)
                
            });
    };

    // Function for getting handling all events
    const accountChangeHandler = (account) => {
        // Setting an address data
        console.log(account)
        setAccount(account)
        // Setting a balance
        getbalance(account);
    };

    return (
        <div className="App">
            {/* Calling all values which we 
       have stored in usestate */}

            <Card className="text-center">
                <Card.Header>
                    <strong>Account: </strong>
                    {account}
                </Card.Header>
                <Card.Body>
                    <Card.Text>
                        <strong>Balance: </strong>
                        {balance}
                    </Card.Text>
                    <Button
                        onClick={btnhandler}
                        variant="primary"
                    >
                        Connect to wallet
                    </Button>

                    <Button
                        onClick={getOwner}
                        variant="primary"
                    >
                        Get Owner
                    </Button>
                </Card.Body>
            </Card>

      
        </div>
    );
}

export default App;
