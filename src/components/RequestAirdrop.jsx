import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

export function RequestAirdop(){
   
    const wallet=useWallet();
    const {connection}=useConnection();
   
   async function airdropHandler(){
        const pubKey=wallet.publicKey;
        const amt=document.getElementById("input_box")?.value;
        await connection.requestAirdrop(pubKey,amt*LAMPORTS_PER_SOL);
        alert("Airdrop has been sent")
    }
    return (
        
    <div className="card">
        <input id="input_box" type="number" placeholder="Enter the SOL"></input>
        <button onClick={airdropHandler}>Airdrop</button>
       
    </div>
    )
}