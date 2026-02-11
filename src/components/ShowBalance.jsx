import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";

export function ShowBalance() {
  const [balance, setBalance] = useState(null);
  const { connection } = useConnection();
  const wallet = useWallet();

  async function showBalanceHandler() {
    if (!wallet.publicKey) {
      alert("Please connect your wallet first!");
      return;
    }

    try {
      const lamports = await connection.getBalance(wallet.publicKey);
      const sol = lamports / 1000000000; // convert to SOL
      setBalance(sol);
    } catch (err) {
      console.error(err);
      alert("Error fetching balance");
    }
  }

  return (
    <div className="card">
      <button onClick={showBalanceHandler}>Show Balance</button>

      {balance !== null && (
        <div>Account balance is {balance} SOL</div>
      )}
    </div>
  );
}