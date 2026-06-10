import Foundation

/// Factory class for creating Greek mythology characters
class GreekCharacters {
    
    // MARK: - Character Presets
    
    static func createAchilles() -> Character {
        return Character(
            name: "Achilles",
            title: "The Undefeatable Warrior",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 100,
            maxStamina: 120,
            damage: 18,
            defense: 12,
            speed: 16,
            specialAbilityPower: 35
        )
    }
    
    static func createHeracles() -> Character {
        return Character(
            name: "Heracles",
            title: "God of Strength",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 140,
            maxStamina: 100,
            damage: 22,
            defense: 18,
            speed: 10,
            specialAbilityPower: 40
        )
    }
    
    static func createAthena() -> Character {
        return Character(
            name: "Athena",
            title: "Goddess of Wisdom & War",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 95,
            maxStamina: 130,
            damage: 16,
            defense: 20,
            speed: 18,
            specialAbilityPower: 38
        )
    }
    
    static func createZeus() -> Character {
        return Character(
            name: "Zeus",
            title: "King of the Gods",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 120,
            maxStamina: 140,
            damage: 20,
            defense: 15,
            speed: 14,
            specialAbilityPower: 45
        )
    }
    
    static func createHades() -> Character {
        return Character(
            name: "Hades",
            title: "Lord of the Underworld",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 110,
            maxStamina: 115,
            damage: 19,
            defense: 17,
            speed: 12,
            specialAbilityPower: 42
        )
    }
    
    static func createPerseus() -> Character {
        return Character(
            name: "Perseus",
            title: "The Monster Slayer",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 85,
            maxStamina: 125,
            damage: 17,
            defense: 11,
            speed: 19,
            specialAbilityPower: 36
        )
    }
    
    static func createAres() -> Character {
        return Character(
            name: "Ares",
            title: "God of War",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 105,
            maxStamina: 110,
            damage: 21,
            defense: 13,
            speed: 15,
            specialAbilityPower: 41
        )
    }
    
    static func createPoseidon() -> Character {
        return Character(
            name: "Poseidon",
            title: "God of the Seas",
            mythologyOrigin: "Greek Mythology",
            maxHealth: 115,
            maxStamina: 120,
            damage: 18,
            defense: 16,
            speed: 13,
            specialAbilityPower: 39
        )
    }
    
    // MARK: - Helper Methods
    
    static func getAllCharacters() -> [Character] {
        return [
            createAchilles(),
            createHeracles(),
            createAthena(),
            createZeus(),
            createHades(),
            createPerseus(),
            createAres(),
            createPoseidon()
        ]
    }
    
    static func getCharacterByName(_ name: String) -> Character? {
        switch name {
        case "Achilles":
            return createAchilles()
        case "Heracles":
            return createHeracles()
        case "Athena":
            return createAthena()
        case "Zeus":
            return createZeus()
        case "Hades":
            return createHades()
        case "Perseus":
            return createPerseus()
        case "Ares":
            return createAres()
        case "Poseidon":
            return createPoseidon()
        default:
            return nil
        }
    }
}
