// content.js

function extractCryptoAddresses() {
    const text = document.body.innerText;
    let addresses = {};

    // Solana (base58)
    const solanaRegex = /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g;
    let solanaMatches = text.match(solanaRegex);
    if (solanaMatches) {
        addresses.solana = [...new Set(solanaMatches)];
    }

    // Ethereum (0x...)
    const ethRegex = /0x[a-fA-F0-9]{40}/g;
    let ethMatches = text.match(ethRegex);
    if (ethMatches) {
        addresses.ethereum = [...new Set(ethMatches)];
    }

    // Bitcoin (P2PKH, P2SH, Bech32)
    const btcRegex = /\b(bc1|[13])[a-zA-HJ-NP-Za-km-z0-9]{25,39}\b/g;
    let btcMatches = text.match(btcRegex);
    if (btcMatches) {
        addresses.bitcoin = [...new Set(btcMatches)];
    }

    // Litecoin
    const ltcRegex = /\b(L|M)[a-km-zA-HJ-NP-Z1-9]{26,33}\b/g;
    let ltcMatches = text.match(ltcRegex);
    if (ltcMatches) {
        addresses.litecoin = [...new Set(ltcMatches)];
    }

    return addresses;
}

function extractSocialLinks() {
    const socialLinks = {};
    const links = document.querySelectorAll('a');

    links.forEach(link => {
        const href = link.href;
        if (href.includes('twitter.com') || href.includes('x.com')) {
            socialLinks.twitter = socialLinks.twitter || [];
            socialLinks.twitter.push(href);
        } else if (href.includes('github.com')) {
            socialLinks.github = socialLinks.github || [];
            socialLinks.github.push(href);
        }
        // Add more social platforms as needed
    });
    return socialLinks;
}

const cryptoAddresses = extractCryptoAddresses();
const socialLinks = extractSocialLinks();

chrome.runtime.sendMessage({
    action: 'contentScriptResult',
    cryptoAddresses: cryptoAddresses,
    socialLinks: socialLinks
});