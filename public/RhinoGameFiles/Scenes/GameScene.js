// States: 'menu' -> 'running' <-> 'paused' -> 'gameover' -> (restart) 'menu'
class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    Textures.generateAll(this);

    const { width, height } = this.scale;
    this.state = 'menu';
    this.score = 0;
    this.scoreTimer = 0;
    this.dataTimer = 0;
    this.physics.world.setBounds(0, 0, width, height);

    this.coroutines = new CoroutineSystem(this);
    this.coroutines.paused = true;
    this.enemies = this.physics.add.group();
    this.items = this.physics.add.group();

    this.player = new Player(this, width * 0.25, height / 2, this.currentSkin());
    this.powerSpawner = new PowerSpawner(this);
    this.enemySpawner = new EnemySpawner(this);

    this.physics.add.overlap(this.player, this.enemies, this.playerCollideEnemy, null, this);
    this.physics.add.overlap(this.player, this.items, this.collectPower, null, this);

    this.keys = this.input.keyboard.addKeys(
      'W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE,E,P,ESC,R'
    );

    // Key presses (events, so even a very quick tap is never missed)
    this.keys.SPACE.on('down', this.onSpace, this);
    this.keys.R.on('down', () => this.state === 'gameover' && this.scene.restart());
    this.keys.E.on('down', () => this.state === 'running' && this.player.useShield());
    this.keys.P.on('down', this.togglePause, this);
    this.keys.ESC.on('down', this.togglePause, this);

    this.createTexts();
    this.scale.on('resize', this.onResize, this);
    this.events.once('shutdown', () => this.scale.off('resize', this.onResize, this));

    this.showOverlay('RHINO GAME', 'press SPACE to start\n\nmove: WASD or arrows\npause: P or ESC');
    window.updateGameData();
  }

  update(time, delta) {
    const dt = Math.min(delta, 50) / 1000; // avoid huge jumps after a lag spike
    if (this.state !== 'running') return;

    this.player.update(dt, this.keys);

    // 10 points per second survived
    this.scoreTimer += dt;
    while (this.scoreTimer >= 0.1) {
      this.scoreTimer -= 0.1;
      this.score += 1;
    }

    this.removeOffscreenEnemies();

    // Send the score to the page a few times per second
    this.dataTimer += delta;
    if (this.dataTimer > 200) {
      this.dataTimer = 0;
      window.updateGameData();
    }
  }

  // ---------- game flow ----------

  onSpace() {
    if (this.state === 'menu') this.startGame();
    else if (this.state === 'gameover') this.scene.restart();
    else if (this.state === 'running') this.player.useHeal();
  }

  startGame() {
    this.state = 'running';
    this.hideOverlay();
    this.coroutines.paused = false;
    this.enemySpawner.start();
    this.powerSpawner.start();
    window.updateGameData();
  }

  togglePause() {
    if (this.state === 'running') {
      this.state = 'paused';
      this.physics.pause();
      this.tweens.pauseAll();
      this.coroutines.paused = true;
      this.showOverlay('PAUSED', 'press P or ESC to continue');
    } else if (this.state === 'paused') {
      this.state = 'running';
      this.physics.resume();
      this.tweens.resumeAll();
      this.coroutines.paused = false;
      this.hideOverlay();
    }
    window.updateGameData();
  }

  gameOver() {
    this.state = 'gameover';
    this.player.die();
    this.physics.pause();
    this.coroutines.paused = true;
    this.cameras.main.shake(250, 0.01);

    const wave = this.enemySpawner.wavesCount;
    const bestScore = Math.max(RhinoSave.get('bestScore', 0), this.score);
    const bestWave = Math.max(RhinoSave.get('bestWave', 0), wave);
    const isRecord = this.score >= bestScore && this.score > 0;
    RhinoSave.set('bestScore', bestScore);
    RhinoSave.set('bestWave', bestWave);

    this.showOverlay(
      'GAME OVER',
      (isRecord ? 'NEW BEST SCORE!\n' : '') +
        'score: ' + this.score + '   wave: ' + wave +
        '\nbest: ' + bestScore +
        '\n\npress SPACE to play again'
    );
    window.updateGameData();
  }

  addScore(points) {
    this.score += points;
  }

  // ---------- collisions ----------

  //when player collides with enemy
  playerCollideEnemy(player, enemy) {
    if (this.state !== 'running') return;
    if (player.takeDamage()) {
      this.cameras.main.shake(120, 0.006);
      if (player.health <= 0) this.gameOver();
    }
  }

  //when player collect a power
  collectPower(player, item) {
    if (player.hasMaxPower) return; // leave it there until the power is used
    player.collectPower();
    this.addScore(25);
    item.destroy();
  }

  removeOffscreenEnemies() {
    const { width, height } = this.scale;
    const margin = 150;
    this.enemies.getChildren().slice().forEach(e => {
      if (e.x < -margin || e.x > width + margin || e.y < -margin || e.y > height + margin) {
        e.destroy();
      }
    });
  }

  // ---------- skins ----------

  currentSkin() {
    const id = RhinoSave.get('skin', 'green');
    return isSkinUnlocked(id) ? id : 'green';
  }

  setSkin(id) {
    if (!isSkinUnlocked(id)) return;
    RhinoSave.set('skin', id);
    this.player.setTexture('player_' + id);
    window.updateGameData();
  }

  // ---------- texts ----------

  createTexts() {
    const style = { fontFamily: 'Tiny5', color: '#39FF14', align: 'center' };
    this.overlayBg = this.add.rectangle(0, 0, 10, 10, 0x000000, 0.75).setDepth(9);
    this.titleText = this.add.text(0, 0, '', { ...style, fontSize: '48px' }).setOrigin(0.5);
    this.subText = this.add.text(0, 0, '', { ...style, fontSize: '20px', lineSpacing: 6 }).setOrigin(0.5, 0);
    this.waveText = this.add.text(0, 0, '', { ...style, fontSize: '32px' }).setOrigin(0.5).setAlpha(0);
    [this.titleText, this.subText, this.waveText].forEach(t => t.setDepth(10));
    this.layoutTexts();
  }

  layoutTexts() {
    const { width, height } = this.scale;
    this.titleText.setPosition(width / 2, height / 2 - 60);
    this.subText.setPosition(width / 2, height / 2 - 20);
    this.waveText.setPosition(width / 2, 50);
    this.overlayBg.setPosition(width / 2, height / 2 + 20).setSize(Math.min(width, 520), 260);
    this.overlayBg.setOrigin(0.5);
  }

  showOverlay(title, sub) {
    this.overlayBg.setVisible(true);
    this.titleText.setText(title).setVisible(true);
    this.subText.setText(sub).setVisible(true);
  }

  hideOverlay() {
    this.overlayBg.setVisible(false);
    this.titleText.setVisible(false);
    this.subText.setVisible(false);
  }

  announceWave(number, name) {
    this.waveText.setText('WAVE ' + number + '  -  ' + name).setAlpha(1);
    this.tweens.add({ targets: this.waveText, alpha: 0, delay: 1200, duration: 600 });
  }

  onResize(gameSize) {
    this.physics.world.setBounds(0, 0, gameSize.width, gameSize.height);
    this.layoutTexts();
  }
}
