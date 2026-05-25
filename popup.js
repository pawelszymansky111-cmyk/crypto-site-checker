// popup.js
document.addEventListener('DOMContentLoaded', () => {
    const checkButton = document.getElementById('checkButton');
    const websiteAgeSpan = document.getElementById('websiteAge');
    const cryptoAddressesSpan = document.getElementById('cryptoAddresses');
    const socialLinksSpan = document.getElementById('socialLinks');
    const locationSpan = document.getElementById('location');

    checkButton.addEventListener('click', () => {
        websiteAgeSpan.textContent = 'Checking...';
        cryptoAddressesSpan.textContent = 'Checking...';
        socialLinksSpan.textContent = 'Checking...';
        locationSpan.textContent = 'Checking...';

        chrome.runtime.sendMessage({ action: 'checkWebsite' });
    });

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message.action === 'updatePopup') {
            console.log('Updating popup with results:', message);

            // Update Crypto Addresses
            let cryptoHtml = '';
            if (message.cryptoAddresses) {
                if (message.cryptoAddresses.solana && message.cryptoAddresses.solana.length > 0) {
                    cryptoHtml += `Solana: ${message.cryptoAddresses.solana.join(', ')}<br>`;
                }
                if (message.cryptoAddresses.ethereum && message.cryptoAddresses.ethereum.length > 0) {
                    cryptoHtml += `Ethereum: ${message.cryptoAddresses.ethereum.join(', ')}<br>`;
                }
                if (message.cryptoAddresses.bitcoin && message.cryptoAddresses.bitcoin.length > 0) {
                    cryptoHtml += `Bitcoin: ${message.cryptoAddresses.bitcoin.join(', ')}<br>`;
                }
                if (message.cryptoAddresses.litecoin && message.cryptoAddresses.litecoin.length > 0) {
                    cryptoHtml += `Litecoin: ${message.cryptoAddresses.litecoin.join(', ')}<br>`;
                }
            }
            cryptoAddressesSpan.innerHTML = cryptoHtml || 'None found.';

            // Update Social Links
            let socialHtml = '';
            if (message.socialLinks) {
                if (message.socialLinks.twitter && message.socialLinks.twitter.length > 0) {
                    socialHtml += `X (Twitter): ${message.socialLinks.twitter.join(', ')}<br>`;
                }
                if (message.socialLinks.github && message.socialLinks.github.length > 0) {
                    socialHtml += `GitHub: ${message.socialLinks.github.join(', ')}<br>`;
                }
            }
            socialLinksSpan.innerHTML = socialHtml || 'None found.';

            // Placeholder for Website Age and Location (to be implemented)
            websiteAgeSpan.textContent = 'N/A (coming soon)'; 
            locationSpan.textContent = 'N/A (coming soon)';
        }
    });
});