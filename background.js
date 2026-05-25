// background.js

chrome.runtime.onInstalled.addListener(() => {
    console.log('Crypto Site Checker extension installed.');
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'checkWebsite') {
        console.log('Received checkWebsite request from popup.');
        chrome.scripting.executeScript({
            target: { tabId: sender.tab.id },
            files: ['content.js']
        }, () => {
            console.log('content.js injected.');
        });
        sendResponse({ status: 'Processing started.' });
    } else if (message.action === 'contentScriptResult') {
        console.log('Received content script results:', message);
        chrome.runtime.sendMessage({ 
            action: 'updatePopup', 
            cryptoAddresses: message.cryptoAddresses, 
            socialLinks: message.socialLinks 
        });
    }
});