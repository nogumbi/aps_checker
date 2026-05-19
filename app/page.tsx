'use client';

import { useState, useEffect } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { ConnectWallet, Wallet, WalletDropdown, WalletDropdownLink, WalletDropdownDisconnect } from '@coinbase/onchainkit/wallet';
import { Address, Avatar, Name, Identity, EthBalance } from '@coinbase/onchainkit/identity';
import { color } from '@coinbase/onchainkit/theme';
import { GraduationCap, Calculator as CalcIcon } from 'lucide-react';
import APSCalculator from './components/APSCalculator';
import UniversityPrograms from './components/UniversityPrograms';

export default function Page() {
  const [activeTab, setActiveTab] = useState('calculator');
  const [apsScore, setApsScore] = useState(0);
  const [hasCalculatedAPS, setHasCalculatedAPS] = useState(false);

  useEffect(() => {
    // Initialize Farcaster Mini App SDK when component mounts
    const initializeFarcasterSDK = async () => {
      try {
        // After your app is fully loaded and ready to display
        await sdk.actions.ready();
        console.log('Farcaster Mini App SDK initialized successfully');
      } catch (error) {
        console.error('Failed to initialize Farcaster Mini App SDK:', error);
      }
    };

    initializeFarcasterSDK();
  }, []);

  const handleAPSCalculated = (aps: number) => {
    setApsScore(aps);
    setHasCalculatedAPS(aps > 0);
    // Automatically switch to programs tab when APS is calculated
    if (aps > 0) {
      setActiveTab('programs');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-light-50 via-white to-secondary-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-light-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent font-heading">
                    SA APS Calculator
                  </h1>
                  <p className="text-sm text-dark-600 font-body">Calculate your university admission points</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Wallet>
                <ConnectWallet>
                  <Avatar className="h-6 w-6" />
                  <Name />
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name />
                    <Address className={color.foregroundMuted} />
                    <EthBalance />
                  </Identity>
                  <WalletDropdownLink icon="wallet" href="https://keys.coinbase.com">
                    Wallet
                  </WalletDropdownLink>
                  <WalletDropdownDisconnect />
                </WalletDropdown>
              </Wallet>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white/60 backdrop-blur-sm border-b border-light-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('calculator')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 flex items-center space-x-2 font-body ${
                activeTab === 'calculator'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-dark-500 hover:text-dark-700 hover:border-light-300'
              }`}
            >
              <CalcIcon className="h-4 w-4" />
              <span>APS Calculator</span>
            </button>
            {hasCalculatedAPS && (
              <button
                onClick={() => setActiveTab('programs')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 flex items-center space-x-2 font-body ${
                  activeTab === 'programs'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-dark-500 hover:text-dark-700 hover:border-light-300'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                <span>University Programs</span>
                <span className="ml-2 px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full font-semibold">
                  APS: {apsScore}
                </span>
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <div className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <APSCalculator onAPSCalculated={handleAPSCalculated} />
              {!hasCalculatedAPS && (
                <div className="max-w-5xl mx-auto">
                  <div className="bg-gradient-to-r from-light-50 to-secondary-50 border border-primary-200 rounded-2xl p-6">
                    <div className="text-center">
                      <GraduationCap className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                      <h3 className="text-lg font-heading text-dark-700 mb-2">
                        Ready to explore university programs?
                      </h3>
                      <p className="text-dark-600 text-sm font-body">
                        Complete your APS calculation above to discover which university programs you qualify for across South Africa.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          {activeTab === 'programs' && hasCalculatedAPS && (
            <UniversityPrograms apsScore={apsScore} />
          )}
        </div>
      </main>

      <footer className="bg-white/80 backdrop-blur-sm border-t border-light-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center space-x-2 text-sm text-dark-500 font-body">
            <span>Built with ❤️ for South African students</span>
            <span>•</span>
            <a
              href="https://www.base.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-800 transition-colors"
            >
              Powered by Base
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
