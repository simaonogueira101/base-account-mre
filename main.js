import { createAppKit } from '@reown/appkit'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, base } from '@reown/appkit/networks'

const statusDiv = document.getElementById('status')

function updateStatus(message, type = 'info') {
  const className = type === 'error' ? 'error' : type === 'success' ? 'success' : ''
  statusDiv.innerHTML = `<p class="${className}"><strong>Status:</strong> ${message}</p>`
}

// Initialize AppKit with Wagmi adapter
const projectId = 'YOUR_PROJECT_ID' // Replace with actual project ID

const wagmiAdapter = new WagmiAdapter({
  networks: [mainnet, base],
  projectId
})

const appKit = createAppKit({
  adapters: [wagmiAdapter],
  networks: [mainnet, base],
  projectId,
  metadata: {
    name: 'Base Account MRE',
    description: 'Minimal reproducible example for Base Account issue',
    url: 'https://example.com',
    icons: ['https://example.com/icon.png']
  },
  enableCoinbase: true, // This should enable Base Account
  coinbasePreference: 'all' // This parameter is deprecated in Base Account SDK v2.4.0
})

document.getElementById('connect-btn').addEventListener('click', async () => {
  try {
    updateStatus('Attempting to connect with Base Account...', 'info')
    
    // This will fail or use deprecated configuration
    await appKit.open()
    
    updateStatus('Connection initiated. Check console for errors.', 'success')
  } catch (error) {
    updateStatus(`Connection failed: ${error.message}`, 'error')
    console.error('Connection error:', error)
  }
})

document.getElementById('check-config-btn').addEventListener('click', () => {
  updateStatus(`
    <strong>Current Configuration Issues:</strong><br><br>
    
    <strong>File:</strong> @reown/appkit-utils/src/ethers/BaseProvider.ts<br><br>
    
    <strong>Current (Incorrect) Code:</strong><br>
    <pre style="background: #fff; padding: 10px; border-left: 3px solid #d32f2f;">
const baseAccountSdk = createBaseAccountSDK({
  appName: metadata?.name,
  appLogoUrl: metadata?.icons[0],
  appChainIds: [...], // ❌ DEPRECATED
  preference: {
    options: coinbasePreference ?? 'all' // ❌ DEPRECATED
  }
})</pre>
    
    <strong>Expected (Correct) Code:</strong><br>
    <pre style="background: #fff; padding: 10px; border-left: 3px solid #2e7d32;">
const baseAccountSdk = createBaseAccountSDK({
  appName: metadata?.name,
  appLogoUrl: metadata?.icons[0]
  // Remove appChainIds and preference
})</pre>
    
    <strong>Reference:</strong> <a href="https://docs.base.org/base-account/quickstart/web" target="_blank">Base Account Docs</a>
  `, 'info')
})

