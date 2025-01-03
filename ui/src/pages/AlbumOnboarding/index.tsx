import React, { useState } from 'react';
import { BrowserProvider, Eip1193Provider } from 'ethers'; // Correct import for ethers.js v6
import { Link } from 'react-router-dom';
import './Navbar.css';

// Define Ethereum type locally
interface Ethereum {
  isMetaMask?: boolean;
  request?: (args: { method: string; params?: any[] }) => Promise<any>;
  on?: (event: string, callback: (...args: any[]) => void) => void;
  removeListener?: (event: string, callback: (...args: any[]) => void) => void;
}

const AlbumOnboarding: React.FC = () => {
  const [account, setAccount] = useState<string | null>(null);
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const connectWallet = async () => {
    const { ethereum } = window as unknown as { ethereum?: Ethereum };

    if (!ethereum || !ethereum.request) {
      setErrorMessage("MetaMask is not installed or is not a valid provider.");
      return;
    }

    try {
      const browserProvider = new BrowserProvider(ethereum as Eip1193Provider); // Cast to Eip1193Provider
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      if (!accounts || accounts.length === 0) {
        throw new Error("No accounts found.");
      }

      const userAccount = accounts[0]; // Use the first account returned
      setAccount(userAccount);
      setProvider(browserProvider);
      setErrorMessage("");
    } catch (error) {
      console.error(error);
      setErrorMessage("Failed to connect to MetaMask.");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>Album Onboarding</h1>
      </div>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <button onClick={connectWallet} className="navbar-button">
          {account ? `Connected: ${account.slice(0, 6)}...${account.slice(-4)}` : "Connect Wallet"}
        </button>
      </div>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </nav>
  );
};

export default AlbumOnboarding;
