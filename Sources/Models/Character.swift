import Foundation

/// Base Character class for all fighters
class Character {
    // MARK: - Properties
    let id: UUID
    let name: String
    let title: String // e.g., "God of War"
    let mythologyOrigin: String
    
    // Combat Stats
    var health: Int
    var maxHealth: Int
    var stamina: Int
    var maxStamina: Int
    var damage: Int
    var defense: Int
    var speed: Int
    var specialAbilityPower: Int
    
    // State
    var isAlive: Bool { health > 0 }
    var staminaPercentage: Double { Double(stamina) / Double(maxStamina) }
    var healthPercentage: Double { Double(health) / Double(maxHealth) }
    
    // MARK: - Initialization
    init(
        name: String,
        title: String,
        mythologyOrigin: String,
        maxHealth: Int,
        maxStamina: Int,
        damage: Int,
        defense: Int,
        speed: Int,
        specialAbilityPower: Int
    ) {
        self.id = UUID()
        self.name = name
        self.title = title
        self.mythologyOrigin = mythologyOrigin
        self.maxHealth = maxHealth
        self.health = maxHealth
        self.maxStamina = maxStamina
        self.stamina = maxStamina
        self.damage = damage
        self.defense = defense
        self.speed = speed
        self.specialAbilityPower = specialAbilityPower
    }
    
    // MARK: - Methods
    
    /// Take damage from opponent
    func takeDamage(_ amount: Int) {
        let actualDamage = max(1, amount - (defense / 2))
        health = max(0, health - actualDamage)
    }
    
    /// Restore health
    func heal(_ amount: Int) {
        health = min(maxHealth, health + amount)
    }
    
    /// Consume stamina for actions
    func consumeStamina(_ amount: Int) -> Bool {
        if stamina >= amount {
            stamina -= amount
            return true
        }
        return false
    }
    
    /// Restore stamina
    func restoreStamina(_ amount: Int = 10) {
        stamina = min(maxStamina, stamina + amount)
    }
    
    /// Reset character for new battle
    func reset() {
        health = maxHealth
        stamina = maxStamina
    }
    
    /// Description of character
    func getDescription() -> String {
        return """
        ⚔️ \(name) - \(title)
        🏛️ Origin: \(mythologyOrigin)
        ❤️ Health: \(health)/\(maxHealth)
        ⚡ Stamina: \(stamina)/\(maxStamina)
        💪 Damage: \(damage)
        🛡️ Defense: \(defense)
        🏃 Speed: \(speed)
        """
    }
}
