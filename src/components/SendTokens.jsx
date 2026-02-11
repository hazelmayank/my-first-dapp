import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";


export function SendTokens(){
    const wallet=useWallet();
    const {connection}=useConnection();

    async function sendToken(){
        let to=document.getElementById("to").value;
        let amt=document.getElementById("amt").value;

        const transaction=new Transaction();
        transaction.add(
            SystemProgram.transfer({
                fromPubkey:wallet.publicKey,
                toPubkey:new PublicKey(to),
                lamports:LAMPORTS_PER_SOL*Number(amt)
            })
        );

        await wallet.sendTransaction(transaction,connection);
        alert("Sent" + amt + "SOl to" + to);
    }

    return(
        <div className="card">
            <input id="to" type="text" placeholder="TO"></input>
            <input type="text" id="amt" placeholder="Amount"></input>
            <button onClick={sendToken}>Send</button>
        </div>
    )
}