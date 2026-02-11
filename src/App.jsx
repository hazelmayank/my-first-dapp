import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton
} from '@solana/wallet-adapter-react-ui';

import '@solana/wallet-adapter-react-ui/styles.css';
import './App.css';

import { RequestAirdop } from './components/RequestAirdrop';
import { ShowBalance } from './components/ShowBalance';
import { SendTokens } from './components/SendTokens';
import { SignMessage } from './components/SignMessage';

function App() {
  return (
    <ConnectionProvider endpoint="https://solana-devnet.g.alchemy.com/v2/jXSinC-CmcSUTsKO-B15v">
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div
            style={{
              width: "100vw",
              display: "flex",
              justifyContent: "space-evenly",
              padding: 20
            }}
          >
            <WalletMultiButton />
            <WalletDisconnectButton />
            <RequestAirdop />
            <ShowBalance />
            <SendTokens />
            <SignMessage />
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;