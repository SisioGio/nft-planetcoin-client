import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// import './App.css'
import { MetaMaskProvider } from './components/MetaMaskContext';
// import { wagmiConfig, ethereumClient, projectId } from './components/web3ModalConfig'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <MetaMaskProvider>
  <App />
</MetaMaskProvider>,

);

