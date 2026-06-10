import Foundation
import SwiftUI

/// Global game constants
struct GameConstants {
    
    // MARK: - Screen Dimensions
    static let screenWidth = UIScreen.main.bounds.width
    static let screenHeight = UIScreen.main.bounds.height
    
    // MARK: - Game States
    enum GameState {
        case mainMenu
        case characterSelect
        case battle
        case battleEnd
        case pause
    }
    
    // MARK: - Combat Actions
    enum CombatAction {
        case basicAttack
        case specialAbility
        case defend
        case heal
        case pass
    }
    
    // MARK: - Colors
    struct Colors {
        static let primary = Color(red: 0.8, green: 0.1, blue: 0.1) // Red for combat
        static let secondary = Color(red: 0.2, green: 0.4, blue: 0.8) // Blue
        static let background = Color(red: 0.1, green: 0.1, blue: 0.15)
        static let text = Color.white
        static let healthGreen = Color.green
        static let staminaBlue = Color.blue
    }
    
    // MARK: - Animation Durations
    struct AnimationDurations {
        static let attackAnimation = 0.5
        static let hitFlash = 0.1
        static let specialAbility = 1.0
    }
    
    // MARK: - Game Balance
    struct Balance {
        static let minDamage = 1
        static let maxDamage = 50
        static let staminaRegenPerTurn = 15
        static let defenseBonus = 5
        static let healAmount = 25
    }
}
