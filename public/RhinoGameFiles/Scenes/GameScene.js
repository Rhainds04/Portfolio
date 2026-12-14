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
    this.gameOverTime = 0;
    this.physics.world.setBounds(0, 0, width, height);

    // Touch screen? Then show touch buttons. Phone layout? Then also draw the HUD in the game.
    this.isTouch = this.sys.game.device.input.touch;
    // '#mobile' (not '?mobile=1'): the part after # survives the host's redirects
    this.showHud = window.location.hash === '#mobile';

    this.coroutines = new CoroutineSystem(this);
    this.coroutines.paused = true;
    this.enemies = this.physics.add.group();
    this.items = this.physics.add.group();

    // The rhino starts in the middle of the screen
    this.player = new Player(this, width / 2, height * 0.62, this.currentSkin());
    this.powerSpawner = new PowerSpawner(this);
    this.enemySpawner = new EnemySpawner(this);

    this.physics.add.overlap(this.player, this.enemies, this.playerCollideEnemy, null, this);
    this.physics.add.overlap(this.player, this.items, this.collectPower, null, this);

    this.setupKeyboard();
    this.setupTouch();

    this.createTexts();
    this.createHud();
    this.createTouchButtons();
    this.scale.on('resize', this.onResize, this);
    this.events.once('shutdown', () => this.scale.off('resize', this.onResize, this));

    this.showOverlay(
      'RHINO GAME',
      this.isTouch
        ? 'drag your finger to move\nand start!'
        : 'move to start!\n\nmove: WASD or arrows\npause: P or ESC'
    );
    window.updateGameData();
  }

  update(time, delta) {
    const dt = Math.min(delta, 50) / 1000; // avoid huge jumps after a lag spike
    this.updateHud();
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

  // ---------- input ----------

  setupKeyboard() {
    this.keys = this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE,E,P,ESC,R');

    // Key presses (events, so even a very quick tap is never missed)
    this.keys.SPACE.on('down', this.onSpace, this);
    this.keys.R.on('down', () => this.state === 'gameover' && this.restart());
    this.keys.E.on('down', () => this.state === 'running' && this.player.useShield());
    this.keys.P.on('down', this.togglePause, this);
    this.keys.ESC.on('down', this.togglePause, this);

    // Move to start: any movement key starts the game
    ['W', 'A', 'S', 'D', 'UP', 'DOWN', 'LEFT', 'RIGHT'].forEach(name =>
      this.keys[name].on('down', () => this.state === 'menu' && this.startGame())
    );
  }

  // Floating joystick: where you put your finger is the center, the direction you drag
  // is the direction the rhino goes, always at the same speed.
  setupTouch() {
    this.drag = null;
    const radius = 40; // how far the knob can go from the center
    const deadZone = 8; // small movements are ignored

    this.joystickRing = this.add.circle(0, 0, radius).setStrokeStyle(3, 0x39ff14, 0.5);
    this.joystickKnob = this.add.circle(0, 0, 14, 0x39ff14, 0.5);
    this.joystickRing.setDepth(25).setVisible(false);
    this.joystickKnob.setDepth(25).setVisible(false);

    this.input.on('pointerdown', (pointer, over) => {
      if (over.length > 0) return; // pressed a button
      if (this.state === 'paused') {
        this.togglePause();
        return;
      }
      if (this.state === 'gameover') {
        // short delay so a finger still on the screen doesn't restart right away
        if (this.time.now - this.gameOverTime > 700) this.restart();
        return;
      }
      this.drag = { x: pointer.x, y: pointer.y, moved: false };
      this.joystickRing.setPosition(pointer.x, pointer.y).setVisible(true);
      this.joystickKnob.setPosition(pointer.x, pointer.y).setVisible(true);
    });

    this.input.on('pointermove', pointer => {
      if (!this.drag || !pointer.isDown) return;
      let dx = pointer.x - this.drag.x;
      let dy = pointer.y - this.drag.y;
      let distance = Math.hypot(dx, dy);

      // The center follows the finger if it goes too far, so changing direction is instant
      if (distance > radius) {
        this.drag.x = pointer.x - (dx / distance) * radius;
        this.drag.y = pointer.y - (dy / distance) * radius;
        dx = pointer.x - this.drag.x;
        dy = pointer.y - this.drag.y;
        distance = radius;
        this.joystickRing.setPosition(this.drag.x, this.drag.y);
      }
      this.joystickKnob.setPosition(pointer.x, pointer.y);

      if (distance > deadZone) {
        if (!this.drag.moved) {
          this.drag.moved = true;
          if (this.state === 'menu') this.startGame();
        }
        this.player.touchDir = { x: dx / distance, y: dy / distance };
      } else {
        this.player.touchDir = null;
      }
    });

    const endDrag = () => {
      if (this.drag && !this.drag.moved && this.state === 'menu') this.startGame();
      this.drag = null;
      this.player.touchDir = null;
      this.joystickRing.setVisible(false);
      this.joystickKnob.setVisible(false);
    };
    this.input.on('pointerup', endDrag);
    this.input.on('pointerupoutside', endDrag);
  }

  // ---------- game flow ----------

  onSpace() {
    if (this.state === 'menu') this.startGame();
    else if (this.state === 'gameover') this.restart();
    else if (this.state === 'running') this.player.useHeal();
  }

  startGame() {
    if (this.state !== 'menu') return;
    this.state = 'running';
    this.hideOverlay();
    this.coroutines.paused = false;
    this.enemySpawner.start();
    this.powerSpawner.start();
    window.updateGameData();
  }

  restart() {
    this.scene.restart();
  }

  togglePause() {
    if (this.state === 'running') {
      this.state = 'paused';
      this.physics.pause();
      this.tweens.pauseAll();
      this.coroutines.paused = true;
      this.drag = null;
      this.player.touchDir = null;
      this.joystickRing.setVisible(false);
      this.joystickKnob.setVisible(false);
      this.showOverlay('PAUSED', this.isTouch ? 'tap to continue' : 'press P or ESC to continue');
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
    this.gameOverTime = this.time.now;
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
        '\n\n' + (this.isTouch ? 'tap to play again' : 'press SPACE to play again')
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
    const small = this.scale.width < 420;
    const style = { fontFamily: 'Tiny5', color: '#39FF14', align: 'center' };
    this.overlayBg = this.add.rectangle(0, 0, 10, 10, 0x000000, 0.75).setDepth(9);
    this.titleText = this.add
      .text(0, 0, '', { ...style, fontSize: small ? '40px' : '48px' })
      .setOrigin(0.5);
    this.subText = this.add
      .text(0, 0, '', { ...style, fontSize: small ? '17px' : '20px', lineSpacing: 6 })
      .setOrigin(0.5, 0);
    this.waveText = this.add
      .text(0, 0, '', { ...style, fontSize: small ? '24px' : '32px' })
      .setOrigin(0.5)
      .setAlpha(0);
    [this.titleText, this.subText, this.waveText].forEach(t => t.setDepth(10));
    this.layoutTexts();
  }

  layoutTexts() {
    const { width, height } = this.scale;
    // The overlay sits in the upper part so the rhino (in the middle) stays visible
    const centerY = height * 0.3;
    this.titleText.setPosition(width / 2, centerY - 60);
    this.subText.setPosition(width / 2, centerY - 20);
    this.waveText.setPosition(width / 2, this.showHud ? 70 : 50);
    this.overlayBg.setPosition(width / 2, centerY + 20).setSize(Math.min(width, 520), 200);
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

  // ---------- HUD (phone layout only: health, power, score, wave) ----------

  createHud() {
    if (!this.showHud) return;
    this.hearts = [0, 1, 2].map(i => this.add.image(16 + i * 26, 18, 'heart').setDepth(20));
    this.pips = [0, 1, 2].map(i => this.add.image(16 + i * 22, 42, 'pip').setDepth(20));
    this.hudText = this.add
      .text(0, 10, '', { fontFamily: 'Tiny5', fontSize: '18px', color: '#39FF14', align: 'right' })
      .setOrigin(1, 0)
      .setDepth(20);
    this.layoutHud();
  }

  layoutHud() {
    if (!this.showHud) return;
    // leave room for the pause button on touch screens
    this.hudText.setPosition(this.scale.width - (this.isTouch ? 56 : 10), 8);
  }

  updateHud() {
    if (!this.showHud) return;
    this.hearts.forEach((h, i) => h.setAlpha(i < this.player.health ? 1 : 0.2));
    this.pips.forEach((p, i) => p.setAlpha(i < this.player.power ? 1 : 0.2));
    this.hudText.setText(this.score + '\nwave ' + this.enemySpawner.wavesCount);
  }

  // ---------- touch buttons (heal, shield, pause) ----------

  createTouchButtons() {
    if (!this.isTouch) return;

    const makeButton = (label, onPress, color = 0x39ff14, w = 120, h = 48) => {
      const text = this.add
        .text(0, 0, label, { fontFamily: 'Tiny5', fontSize: '22px', color: '#ffffff' })
        .setOrigin(0.5);
      const box = this.add.rectangle(0, 0, w, h, 0x000000, 0.7).setStrokeStyle(3, color);
      const button = this.add.container(0, 0, [box, text]).setDepth(30).setSize(w, h);
      button.setInteractive({ useHandCursor: true });
      button.on('pointerdown', () => {
        box.setFillStyle(0x39ff14, 0.4);
        onPress();
      });
      button.on('pointerup', () => box.setFillStyle(0x000000, 0.7));
      button.on('pointerout', () => box.setFillStyle(0x000000, 0.7));
      button.box = box;
      return button;
    };

    this.healButton = makeButton('HEAL', () => this.player.useHeal());
    this.shieldButton = makeButton('SHIELD', () => this.player.useShield(), 0xffffff);
    this.pauseButton = makeButton('II', () => this.togglePause(), 0x39ff14, 44, 44);
    this.layoutTouchButtons();

    // Heal/shield only show up when the power is full
    this.events.on('update', () => {
      const ready = this.state === 'running' && this.player.hasMaxPower;
      this.healButton.setVisible(ready && this.player.health < 3);
      this.shieldButton.setVisible(ready);
      this.pauseButton.setVisible(this.state === 'running' || this.state === 'paused');
    });
  }

  layoutTouchButtons() {
    if (!this.isTouch) return;
    const { width, height } = this.scale;
    this.healButton.setPosition(width / 2 - 70, height - 40);
    this.shieldButton.setPosition(width / 2 + 70, height - 40);
    this.pauseButton.setPosition(width - 28, 28);
  }

  onResize(gameSize) {
    this.physics.world.setBounds(0, 0, gameSize.width, gameSize.height);
    this.layoutTexts();
    this.layoutHud();
    this.layoutTouchButtons();
  }
}
