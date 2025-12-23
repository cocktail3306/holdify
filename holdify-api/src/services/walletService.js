const fs = require('fs');
const path = require('path');

// Load mock data
const traitsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/traits.json')));
const badgesData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/badges.json')));

// Utility function to pick random items from an array
const pickRandomItems = (array, n) => {
    const shuffled = array.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, n);
};

// Function to simulate wallet connection and retrieve traits and badges
const connectWallet = () => {
    const N = Math.floor(Math.random() * 10) + 1; // Random number between 1 and 10
    const selectedTraits = pickRandomItems(traitsData, N);
    const traitImages = selectedTraits.map(trait => trait.imageUrl);

    // Check for badges
    const badgeImages = [];
    const traitTypes = selectedTraits.map(trait => trait.type);
    const uniqueTraitTypes = [...new Set(traitTypes)];

    uniqueTraitTypes.forEach(type => {
        const hasAllTraits = selectedTraits.every(trait => trait.type !== type || traitTypes.includes(type));
        if (hasAllTraits) {
            const badge = badgesData.find(badge => badge.type === type);
            if (badge) {
                badgeImages.push(badge.imageUrl);
            }
        }
    });

    return {
        traits: traitImages,
        badges: badgeImages
    };
};

module.exports = {
    connectWallet
};