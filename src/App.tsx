import { useState } from "react";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export default function App() {
  const [wallet, setWallet] = useState<string | null>(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setWallet(accounts[0]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "white",
        padding: 40,
        fontFamily: "Arial",
      }}
    >
      <h1>🔥 Ali Alkhtri Web3 Portfolio</h1>

      <p style={{ color: "#888" }}>
        Web3 Developer | dApp & Wallet Integration
      </p>

      <button
        onClick={connectWallet}
        style={{
          marginTop: 20,
          padding: "12px 18px",
          background: "#6c5ce7",
          color: "white",
          border: "none",
          borderRadius: 10,
          cursor: "pointer",
        }}
      >
        {wallet
          ? wallet.slice(0, 6) + "..." + wallet.slice(-4)
          : "Connect Wallet"}
      </button>
    </div>
  );
}
