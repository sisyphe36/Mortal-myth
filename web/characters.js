// Character data
const characters = [
    {
        id: 1,
        name: 'Achilles',
        title: 'The Undefeatable Warrior',
        emoji: '⚔️',
        maxHealth: 100,
        maxStamina: 120,
        damage: 18,
        defense: 12,
        speed: 16,
        specialAbilityPower: 35,
        description: 'Fast and balanced warrior from Greek mythology'
    },
    {
        id: 2,
        name: 'Heracles',
        title: 'God of Strength',
        emoji: '💪',
        maxHealth: 140,
        maxStamina: 100,
        damage: 22,
        defense: 18,
        speed: 10,
        specialAbilityPower: 40,
        description: 'Powerful and heavy hitter'
    },
    {
        id: 3,
        name: 'Athena',
        title: 'Goddess of Wisdom & War',
        emoji: '🛡️',
        maxHealth: 95,
        maxStamina: 130,
        damage: 16,
        defense: 20,
        speed: 18,
        specialAbilityPower: 38,
        description: 'Defensive and swift goddess'
    },
    {
        id: 4,
        name: 'Zeus',
        title: 'King of the Gods',
        emoji: '⚡',
        maxHealth: 120,
        maxStamina: 140,
        damage: 20,
        defense: 15,
        speed: 14,
        specialAbilityPower: 45,
        description: 'Balanced and powerful god'
    },
    {
        id: 5,
        name: 'Hades',
        title: 'Lord of the Underworld',
        emoji: '💀',
        maxHealth: 110,
        maxStamina: 115,
        damage: 19,
        defense: 17,
        speed: 12,
        specialAbilityPower: 42,
        description: 'Middle ground fighter'
    },
    {
        id: 6,
        name: 'Perseus',
        title: 'The Monster Slayer',
        emoji: '🏹',
        maxHealth: 85,
        maxStamina: 125,
        damage: 17,
        defense: 11,
        speed: 19,
        specialAbilityPower: 36,
        description: 'Fastest warrior with precision'
    },
    {
        id: 7,
        name: 'Ares',
        title: 'God of War',
        emoji: '🔥',
        maxHealth: 105,
        maxStamina: 110,
        damage: 21,
        defense: 13,
        speed: 15,
        specialAbilityPower: 41,
        description: 'Aggressive war god'
    },
    {
        id: 8,
        name: 'Poseidon',
        title: 'God of the Seas',
        emoji: '🌊',
        maxHealth: 115,
        maxStamina: 120,
        damage: 18,
        defense: 16,
        speed: 13,
        specialAbilityPower: 39,
        description: 'Strong defense and balanced stats'
    }
];

function getCharacterById(id) {
    return characters.find(c => c.id === id);
}

function getAllCharacters() {
    return characters;
}
