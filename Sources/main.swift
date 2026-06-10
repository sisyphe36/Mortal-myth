import Foundation

// MARK: - Main Game Entry Point

func main() {
    print("⚔️ =======================================\n")
    print("  MORTAL MYTH - iOS Combat Game")
    print("\n⚔️ =======================================")
    print("\nWelcome to the arena of legends!\n")
    
    // Demo: Show all available characters
    print("📋 Available Characters:")
    print("--------------------------")
    let allCharacters = GreekCharacters.getAllCharacters()
    for (index, character) in allCharacters.enumerated() {
        print("\n(\(index + 1)) \(character.name) - \(character.title)")
        print("    HP: \(character.maxHealth) | STM: \(character.maxStamina) | DMG: \(character.damage) | SPD: \(character.speed)")
    }
    
    // Demo Battle: Zeus vs Poseidon
    print("\n\n⚔️ =======================================\n")
    print("  DEMO BATTLE: Zeus vs Poseidon")
    print("\n⚔️ =======================================")
    
    let zeus = GreekCharacters.createZeus()
    let poseidon = GreekCharacters.createPoseidon()
    
    let combatSystem = CombatSystem(player1: zeus, player2: poseidon)
    
    print("\n🏛️ BATTLE START!\n")
    print(combatSystem.getBattleStatus())
    
    // Simulate 5 turns of combat
    for turn in 1...5 {
        print("\n=== TURN \(turn) ===")
        
        // Zeus attacks
        combatSystem.basicAttack(attacker: zeus, defender: poseidon)
        
        if poseidon.isAlive {
            // Poseidon counterattacks
            combatSystem.basicAttack(attacker: poseidon, defender: zeus)
        }
        
        combatSystem.nextTurn()
        
        if combatSystem.isGameOver {
            break
        }
    }
    
    print("\n\n" + combatSystem.getBattleStatus())
    
    if combatSystem.isGameOver {
        print("\n🏁 BATTLE OVER!")
        if let winner = combatSystem.winner {
            print("\n🥇 WINNER: \(winner.name)!\n")
        }
    }
    
    combatSystem.printBattleLog()
    
    print("\n✨ Game demo complete!")
    print("For full iOS app, build with Xcode using SwiftUI framework.\n")
}

// Run the main game logic
main()
