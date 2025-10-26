'use client'

import { Wallet } from 'lucide-react'

export function ConnectWalletButton() {
  const handleConnect = () => {
    // This will be implemented with OnchainKit's ConnectWallet component
    console.log('Connect wallet clicked')
  }

  return (
    <button
      onClick={handleConnect}
      className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-accent transition-colors duration-200"
    >
      <Wallet className="w-4 h-4" />
      Connect
    </button>
  )
}
