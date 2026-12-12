// Saved in the browser (best score, best wave, chosen skin)
window.RhinoSave = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem('rhinoGame.' + key);
      return value === null ? fallback : JSON.parse(value);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('rhinoGame.' + key, JSON.stringify(value));
    } catch (e) {}
  },
};

function isSkinUnlocked(id) {
  const skin = RHINO_SKINS.find(s => s.id === id);
  return !!skin && RhinoSave.get('bestWave', 0) >= skin.unlockWave;
}

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#000000',
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: '100%',
    height: '100%',
  },
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
    },
  },
  scene: [GameScene],
};

window.rhinoGameData = {
  player: {
    position: { x: 0, y: 0 },
    health: 3,
    power: 0,
    score: 0,
    hasMaxPower: false,
  },
  enemySpawner: {
    wavesCount: 0,
  },
  bestScore: 0,
  bestWave: 0,
  skin: 'green',
  skins: [],
  gameState: 'initializing',
};

// Sends the game state to the React page (health, power, score, menus...)
window.updateGameData = function () {
  const gameScene = window.game && window.game.scene.getScene('GameScene');
  if (!gameScene || !gameScene.player || !gameScene.enemySpawner) return;

  const data = window.rhinoGameData;
  const player = gameScene.player;
  data.player.position.x = player.x;
  data.player.position.y = player.y;
  data.player.health = player.health;
  data.player.power = player.power;
  data.player.score = gameScene.score;
  data.player.hasMaxPower = player.hasMaxPower;
  data.enemySpawner.wavesCount = gameScene.enemySpawner.wavesCount;
  data.gameState = gameScene.state;
  data.bestScore = RhinoSave.get('bestScore', 0);
  data.bestWave = RhinoSave.get('bestWave', 0);
  data.skin = gameScene.currentSkin();
  data.skins = RHINO_SKINS.map(s => ({
    id: s.id,
    name: s.name,
    color: s.color,
    unlockWave: s.unlockWave,
    unlocked: isSkinUnlocked(s.id),
  }));

  try {
    window.parent.postMessage(data, '*');
  } catch (e) {
    console.error('Failed to send game data to parent:', e);
  }
};

// Commands from the React page (skin menu, pause button)
window.addEventListener('message', event => {
  const message = event.data;
  if (!message || !message.type) return;
  const gameScene = window.game && window.game.scene.getScene('GameScene');
  if (!gameScene || !gameScene.player) return;

  if (message.type === 'setSkin') gameScene.setSkin(message.skin);
  if (message.type === 'togglePause') gameScene.togglePause();
  if (message.type === 'requestData') window.updateGameData();
  window.focus();
});

// Wait for the pixel font so the texts don't flash in a default font
document.fonts
  .load('20px Tiny5')
  .catch(() => {})
  .finally(() => {
    window.game = new Phaser.Game(config);
  });
