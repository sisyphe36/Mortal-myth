import Foundation

/// Manages combat mechanics between two characters
class CombatSystem {
    
    // MARK: - Properties
    var player1: Character
    var player2: Character
    var currentTurn: Int = 0
    var battleLog: [String] = []
    var isGameOver: Bool { !player1.isAlive || !player2.isAlive }
    var winner: Character? { isGameOver ? (player1.isAlive ? player1 : player2) : nil }
    
    // MARK: - Initialization
    init(player1: Character, player2: Character) {
        self.player1 = player1
        self.player2 = player2
    }
    
    // MARK: - Combat Methods
    
    /// Execute a basic attack
    func basicAttack(attacker: Character, defender: Character) {
        guard attacker.consumeStamina(10) else {
            addLog("\(attacker.name) is too tired to attack!")
            return
        }
        
        let damage = calculateDamage(attacker: attacker, defender: defender)
        defender.takeDamage(damage)
        
        addLog("⚔️ \(attacker.name) attacks \(defender.name) for \(damage) damage!")
        addLog("❤️ \(defender.name) health: \(defender.health)/\(defender.maxHealth)")
    }
    
    /// Execute a special ability
    func specialAbility(attacker: Character, defender: Character) {
        guard attacker.consumeStamina(30) else {
            addLog("\(attacker.name) doesn't have enough stamina for special ability!")
            return
        }
        
        let damage = calculateDamage(attacker: attacker, defender: defender, multiplier: 1.5)
        defender.takeDamage(damage)
        
        addLog("⚡ \(attacker.name) uses special ability on \(defender.name) for \(damage) damage!")
        addLog("❤️ \(defender.name) health: \(defender.health)/\(defender.maxHealth)")
    }
    
    /// Defend action (reduce damage next turn)
    func defend(character: Character) {
        guard character.consumeStamina(5) else {
            addLog("\(character.name) doesn't have enough stamina to defend!")
            return
        }
        
        addLog("🛡️ \(character.name) takes a defensive stance!")
        character.defense += 5
    }
    
    /// Heal action
    func heal(character: Character) {
        guard character.consumeStamina(15) else {
            addLog("\(character.name) doesn't have enough stamina to heal!")
            return
        }
        
        let healAmount = 25
        character.heal(healAmount)
        
        addLog("💚 \(character.name) heals for \(healAmount) health!")
        addLog("❤️ \(character.name) health: \(character.health)/\(character.maxHealth)")
    }
    
    // MARK: - Helper Methods
    
    /// Calculate damage with variance
    private func calculateDamage(attacker: Character, defender: Character, multiplier: Double = 1.0) -> Int {
        let baseDamage = Double(attacker.damage)
        let variance = Double.random(in: 0.8...1.2)
        let actualDamage = Int(baseDamage * variance * multiplier)
        return max(1, actualDamage)
    }
    
    /// Restore stamina at end of turn
    func restoreStamina(for character: Character) {
        character.restoreStamina(15)
    }
    
    /// Add message to battle log
    private func addLog(_ message: String) {
        battleLog.append("[Turn \(currentTurn)]: \(message)")
    }
    
    /// Get battle status
    func getBattleStatus() -> String {
        return """
        ⚔️ BATTLE STATUS
        ================
        🔴 \(player1.name): \(player1.health)/\(player1.maxHealth) HP
        🔵 \(player2.name): \(player2.health)/\(player2.maxHealth) HP
        
        Turn: \(currentTurn)
        Game Over: \(isGameOver)
        """
    }
    
    /// Print full battle log
    func printBattleLog() {
        print("\n=== BATTLE LOG ===")
        for entry in battleLog {
            print(entry)
        }
        print("==================\n")
    }
    
    /// Start new round
    func nextTurn() {
        currentTurn += 1
        restoreStamina(for: player1)
        restoreStamina(for: player2)
    }
}
