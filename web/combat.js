// Combat system
class Fighter {
    constructor(characterData) {
        this.id = characterData.id;
        this.name = characterData.name;
        this.title = characterData.title;
        this.emoji = characterData.emoji;
        this.maxHealth = characterData.maxHealth;
        this.health = characterData.maxHealth;
        this.maxStamina = characterData.maxStamina;
        this.stamina = characterData.maxStamina;
        this.damage = characterData.damage;
        this.defense = characterData.defense;
        this.speed = characterData.speed;
        this.specialAbilityPower = characterData.specialAbilityPower;
    }

    takeDamage(amount) {
        const actualDamage = Math.max(1, amount - (this.defense / 2));
        this.health = Math.max(0, this.health - actualDamage);
        return actualDamage;
    }

    heal(amount) {
        this.health = Math.min(this.maxHealth, this.health + amount);
    }

    consumeStamina(amount) {
        if (this.stamina >= amount) {
            this.stamina -= amount;
            return true;
        }
        return false;
    }

    restoreStamina(amount = 15) {
        this.stamina = Math.min(this.maxStamina, this.stamina + amount);
    }

    isAlive() {
        return this.health > 0;
    }

    reset() {
        this.health = this.maxHealth;
        this.stamina = this.maxStamina;
    }

    getHealthPercentage() {
        return (this.health / this.maxHealth) * 100;
    }

    getStaminaPercentage() {
        return (this.stamina / this.maxStamina) * 100;
    }
}

class CombatSystem {
    constructor(player1, player2) {
        this.player1 = player1;
        this.player2 = player2;
        this.battleLog = [];
        this.currentTurn = 0;
        this.isGameOver = false;
        this.winner = null;
        this.currentPlayer = player1.speed >= player2.speed ? player1 : player2;
        this.opponent = this.currentPlayer === player1 ? player2 : player1;
    }

    addLog(message) {
        this.battleLog.push(`[Turn ${this.currentTurn}]: ${message}`);
    }

    calculateDamage(attacker, multiplier = 1.0) {
        const baseDamage = attacker.damage;
        const variance = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
        const actualDamage = Math.floor(baseDamage * variance * multiplier);
        return Math.max(1, actualDamage);
    }

    basicAttack() {
        if (!this.currentPlayer.consumeStamina(10)) {
            this.addLog(`${this.currentPlayer.name} is too tired to attack!`);
            return false;
        }

        const damage = this.calculateDamage(this.currentPlayer);
        const actualDamage = this.opponent.takeDamage(damage);

        this.addLog(`⚔️ ${this.currentPlayer.name} attacks ${this.opponent.name} for ${actualDamage} damage!`);
        this.addLog(`❤️ ${this.opponent.name} HP: ${this.opponent.health}/${this.opponent.maxHealth}`);
        return true;
    }

    specialAbility() {
        if (!this.currentPlayer.consumeStamina(30)) {
            this.addLog(`${this.currentPlayer.name} doesn't have enough stamina for special ability!`);
            return false;
        }

        const damage = this.calculateDamage(this.currentPlayer, 1.5);
        const actualDamage = this.opponent.takeDamage(damage);

        this.addLog(`⚡ ${this.currentPlayer.name} uses SPECIAL ABILITY on ${this.opponent.name} for ${actualDamage} damage!`);
        this.addLog(`❤️ ${this.opponent.name} HP: ${this.opponent.health}/${this.opponent.maxHealth}`);
        return true;
    }

    defend() {
        if (!this.currentPlayer.consumeStamina(5)) {
            this.addLog(`${this.currentPlayer.name} doesn't have enough stamina to defend!`);
            return false;
        }

        this.currentPlayer.defense += 5;
        this.addLog(`🛡️ ${this.currentPlayer.name} takes a DEFENSIVE STANCE! Defense +5`);
        return true;
    }

    heal() {
        if (!this.currentPlayer.consumeStamina(15)) {
            this.addLog(`${this.currentPlayer.name} doesn't have enough stamina to heal!`);
            return false;
        }

        const healAmount = 25;
        this.currentPlayer.heal(healAmount);

        this.addLog(`❤️ ${this.currentPlayer.name} HEALS for ${healAmount} HP!`);
        this.addLog(`❤️ ${this.currentPlayer.name} HP: ${this.currentPlayer.health}/${this.currentPlayer.maxHealth}`);
        return true;
    }

    nextTurn() {
        // Reset defense bonus
        this.currentPlayer.defense = this.currentPlayer.defense <= this.currentPlayer.defense ? this.currentPlayer.defense - 5 : this.currentPlayer.defense;
        
        // Restore stamina
        this.currentPlayer.restoreStamina(15);
        this.opponent.restoreStamina(15);

        // Switch turns
        [this.currentPlayer, this.opponent] = [this.opponent, this.currentPlayer];
        this.currentTurn++;

        // Check game over
        if (!this.opponent.isAlive()) {
            this.isGameOver = true;
            this.winner = this.currentPlayer;
            this.addLog(`\n🏆 ${this.winner.name} WINS THE BATTLE!`);
        }
    }

    getBattleStatus() {
        return {
            p1: this.player1,
            p2: this.player2,
            turn: this.currentTurn,
            isOver: this.isGameOver,
            winner: this.winner
        };
    }
}
