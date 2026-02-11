import { useWallet } from "@solana/wallet-adapter-react";
import bs58 from "bs58";
import * as ed25519 from "@noble/ed25519";
import { sha512 } from "@noble/hashes/sha512";

// 🔥 REQUIRED for noble v2
ed25519.utils.sha512Sync = (...m) =>
  sha512(ed25519.utils.concatBytes(...m));

export function SignMessage() {
  const { publicKey, signMessage } = useWallet();

  async function signMessageHandler() {
    try {
      if (!publicKey) throw new Error("Wallet is not connected yet");
      if (!signMessage) throw new Error("Wallet can't sign messages");

      const message = document.getElementById("message").value;
      const encodedMessage = new TextEncoder().encode(message);

      const signature = await signMessage(encodedMessage);

      const isValid = await ed25519.verify(
        signature,
        encodedMessage,
        publicKey.toBytes()
      );

      if (!isValid) throw new Error("Message Signing Failed");

      alert(`Success, signature: ${bs58.encode(signature)}`);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  return (
    <div className="card">
      <input type="text" id="message" placeholder="Message" />
      <button onClick={signMessageHandler}>Sign Message</button>
    </div>
  );
}