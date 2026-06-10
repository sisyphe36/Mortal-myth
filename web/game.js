// Game state and logic
let gameState = {
    currentScreen: 'mainMenu',
    player1: null,
    player2: null,
    combat: null
};

// Screen management
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
        gameState.currentScreen = screenId;
    }
}

function backToMenu() {
    showScreen('mainMenu');
}

// Main game flow
function startGame() {
    showScreen('characterSelect');
    displayCharacterSelection();
}

function displayCharacterSelection() {
    const grid = document.getElementById('characterGrid');
    grid.innerHTML = '';

    let selectedCount = 0;

    characters.forEach(char => {
        const card = document.createElement('div');
        card.className = 'character-card selectable';
        card.innerHTML = `
            <div class="emoji">${char.emoji}</div>
            <div class="name">${char.name}</div>
            <div class="title">${char.title}</div>
            <div class="stats-mini">
                <div>❤️ ${char.maxHealth}</div>
                <div>⚡ ${char.damage}</div>
                <div>🛡️ ${char.defense}</div>
            </div>
        `;

        card.onclick = () => selectCharacter(char, selectedCount);
        grid.appendChild(card);
    });
}

function selectCharacter(char, selectedCount) {
    if (!gameState.player1) {
        gameState.player1 = new Fighter(char);
        alert(`${char.name} selected as Player 1!`);
        showCharacterSelectionForPlayer2();
    }
}

function showCharacterSelectionForPlayer2() {
    const grid = document.getElementById('characterGrid');
    grid.innerHTML = '';
    grid.innerHTML += '<h3 style="grid-column: 1/-1; color: #ff6b6b; margin-bottom: 20px;">Select Player 2 Character</h3>';

    characters.forEach(char => {
        const card = document.createElement('div');
        card.className = 'character-card selectable';
        card.innerHTML = `
            <div class="emoji">${char.emoji}</div>
            <div class="name">${char.name}</div>
            <div class="title">${char.title}</div>
            <div class="stats-mini">
                <div>❤️ ${char.maxHealth}</div>
                <div>⚡ ${char.damage}</div>
                <div>🛡️ ${char.defense}</div>
            </div>
        `;

        card.onclick = () => startBattle(char);
        grid.appendChild(card);
    });
}

function startBattle(player2Char) {
    gameState.player2 = new Fighter(player2Char);
    gameState.combat = new CombatSystem(gameState.player1, gameState.player2);

    showScreen('battleScreen');
    updateBattleDisplay();
    updateBattleLog();
}

function updateBattleDisplay() {
    const p1 = gameState.combat.player1;
    const p2 = gameState.combat.player2;

    // Player 1
    document.getElementById('p1Name').textContent = p1.name;
    document.getElementById('p1Title').textContent = p1.title;
    document.getElementById('p1Image').textContent = p1.emoji;
    document.getElementById('p1HP').textContent = `${p1.health}/${p1.maxHealth}`;
    document.getElementById('p1Stamina').textContent = `${p1.stamina}/${p1.maxStamina}`;
    document.getElementById('p1HealthBar').style.width = p1.getHealthPercentage() + '%';
    document.getElementById('p1StaminaBar').style.width = p1.getStaminaPercentage() + '%';

    // Player 2
    document.getElementById('p2Name').textContent = p2.name;
    document.getElementById('p2Title').textContent = p2.title;
    document.getElementById('p2Image').textContent = p2.emoji;
    document.getElementById('p2HP').textContent = `${p2.health}/${p2.maxHealth}`;
    document.getElementById('p2Stamina').textContent = `${p2.stamina}/${p2.maxStamina}`;
    document.getElementById('p2HealthBar').style.width = p2.getHealthPercentage() + '%';
    document.getElementById('p2StaminaBar').style.width = p2.getStaminaPercentage() + '%';

    // Update button states
    updateActionButtons();
}

function updateActionButtons() {
    const currentPlayer = gameState.combat.currentPlayer;
    const attackBtn = document.getElementById('attackBtn');
    const specialBtn = document.getElementById('specialBtn');
    const defendBtn = document.getElementById('defendBtn');
    const healBtn = document.getElementById('healBtn');

    // Disable all buttons if not player 1's turn (AI for player 2)
    const isPlayer1Turn = currentPlayer === gameState.combat.player1;

    if (!isPlayer1Turn) {
        attackBtn.disabled = true;
        specialBtn.disabled = true;
        defendBtn.disabled = true;
        healBtn.disabled = true;
        
        // AI turn for player 2
        setTimeout(() => aiTurn(), 1000);
    } else {
        attackBtn.disabled = currentPlayer.stamina < 10;
        specialBtn.disabled = currentPlayer.stamina < 30;
        defendBtn.disabled = currentPlayer.stamina < 5;
        healBtn.disabled = currentPlayer.stamina < 15 || currentPlayer.health === currentPlayer.maxHealth;
    }
}

function playerAction(action) {
    let success = false;

    switch (action) {
        case 'attack':
            success = gameState.combat.basicAttack();
            break;
        case 'special':
            success = gameState.combat.specialAbility();
            break;
        case 'defend':
            success = gameState.combat.defend();
            break;
        case 'heal':
            success = gameState.combat.heal();
            break;
    }

    if (success) {
        updateBattleDisplay();
        updateBattleLog();

        if (gameState.combat.isGameOver) {
            endBattle();
            return;
        }

        gameState.combat.nextTurn();
        updateBattleDisplay();
        updateBattleLog();
    }
}

function aiTurn() {
    if (gameState.combat.isGameOver) return;

    const ai = gameState.combat.currentPlayer;
    const opponent = gameState.combat.opponent;
    const healthPercent = ai.getHealthPercentage();
    const staminaPercent = ai.getStaminaPercentage();

    let action = 'attack';

    // AI decision making
    if (healthPercent < 30 && ai.stamina >= 15) {
        action = 'heal';
    } else if (healthPercent < 50 && ai.stamina >= 5) {
        action = 'defend';
    } else if (ai.stamina >= 30 && staminaPercent > 70) {
        action = 'special';
    } else if (ai.stamina < 10) {
        action = 'defend';
    }

    switch (action) {
        case 'attack':
            gameState.combat.basicAttack();
            break;
        case 'special':
            gameState.combat.specialAbility();
            break;
        case 'defend':
            gameState.combat.defend();
            break;
        case 'heal':
            gameState.combat.heal();
            break;
    }

    updateBattleDisplay();
    updateBattleLog();

    if (gameState.combat.isGameOver) {
        endBattle();
        return;
    }

    gameState.combat.nextTurn();
    updateBattleDisplay();
    updateBattleLog();
}

function updateBattleLog() {
    const logContent = document.getElementById('battleLogContent');
    const recentLogs = gameState.combat.battleLog.slice(-10); // Show last 10
    
    logContent.innerHTML = recentLogs.map(log => `<div class="log-entry">${log}</div>`).join('');
    logContent.scrollTop = logContent.scrollHeight;
}

function endBattle() {
    const winner = gameState.combat.winner;
    const loser = winner === gameState.combat.player1 ? gameState.combat.player2 : gameState.combat.player1;

    document.getElementById('endTitle').textContent = `🏆 ${winner.name} WINS! 🏆`;
    document.getElementById('winnerInfo').innerHTML = `
        <div>${winner.title}</div>
        <br>
        <div>defeated ${loser.name}!</div>
        <div style="margin-top: 20px; font-size: 1.2em;">⚔️ VICTORY ⚔️</div>
    `;

    showScreen('battleEnd');
}

function showCharacters() {
    const grid = document.getElementById('charactersGrid');
    grid.innerHTML = '';

    characters.forEach(char => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.innerHTML = `
            <div class="emoji">${char.emoji}</div>
            <div class="name">${char.name}</div>
            <div class="title">${char.title}</div>
            <div style="color: #888; margin-top: 10px; font-size: 0.85em;">" ${char.description} "</div>
            <div class="stats-mini">
                <div>❤️ Health: ${char.maxHealth}</div>
                <div>⚡ Damage: ${char.damage}</div>
                <div>🛡️ Defense: ${char.defense}</div>
                <div>🏃 Speed: ${char.speed}</div>
                <div>💫 Special: ${char.specialAbilityPower}</div>
            </div>
        `;
        grid.appendChild(card);
    });

    showScreen('charactersInfo');
}

function showCredits() {
    showScreen('creditsScreen');
}

// Initialize game
window.addEventListener('load', () => {
    showScreen('mainMenu');
});
