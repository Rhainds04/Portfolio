class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, skin) {
    super(scene, x, y, 'player_' + skin);

    this.scene = scene;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);

    // Small round hitbox in the middle of the sprite (Undertale-style):
    // only the core of the rhino can get hit.
    const radius = 7;
    this.body.setCircle(radius, this.width / 2 - radius, this.height / 2 - radius);

    this.maxSpeed = 240; // pixels per second
    this.responsiveness = 14; // higher = snappier, lower = more slide

    this.health = 3;
    this.power = 0;
    this.hasMaxPower = false;
    this.isInvulnerable = false;
    this.touchDir = null; // {x, y} direction while a finger drags

    this.shield = scene.add
      .circle(x, y, 26)
      .setStrokeStyle(3, 0xffffff)
      .setVisible(false);
  }

  update(dt, keys) {
    this.handleMovement(dt, keys);
    this.shield.setPosition(this.x, this.y);
  }

  handleMovement(dt, keys) {
    const right = keys.D.isDown || keys.RIGHT.isDown;
    const left = keys.A.isDown || keys.LEFT.isDown;
    const down = keys.S.isDown || keys.DOWN.isDown;
    const up = keys.W.isDown || keys.UP.isDown;

    let dx = right - left;
    let dy = down - up;
    const length = Math.hypot(dx, dy) || 1; // same speed in diagonal
    let targetX = (dx / length) * this.maxSpeed;
    let targetY = (dy / length) * this.maxSpeed;

    // Finger joystick (set by GameScene): same speed as the keyboard, in the finger's direction
    if (this.touchDir && dx === 0 && dy === 0) {
      targetX = this.touchDir.x * this.maxSpeed;
      targetY = this.touchDir.y * this.maxSpeed;
    }

    // Ease the velocity toward the target: smooth start and stop
    const t = 1 - Math.exp(-this.responsiveness * dt);
    this.body.velocity.x += (targetX - this.body.velocity.x) * t;
    this.body.velocity.y += (targetY - this.body.velocity.y) * t;
  }

  // SPACE with full power: restore health
  useHeal() {
    if (!this.hasMaxPower || this.health >= 3) return;
    this.hasMaxPower = false;
    this.scene.coroutines.start(this.graduallyIncreaseHealth.bind(this));
    this.scene.coroutines.start(this.graduallyRemovePower.bind(this));
  }

  // E with full power: shield for a few seconds
  useShield() {
    if (!this.hasMaxPower) return;
    this.hasMaxPower = false;
    this.scene.coroutines.start(this.graduallyRemovePower.bind(this));
    this.scene.coroutines.start(this.shieldRoutine.bind(this));
  }

  //gradually remove power to create an animation with the images
  *graduallyRemovePower() {
    while (this.power > 0) {
      this.power--;
      window.updateGameData();
      yield 150;
    }
  }

  *graduallyIncreaseHealth() {
    while (this.health < 3) {
      this.health++;
      window.updateGameData();
      yield 150;
    }
  }

  takeDamage() {
    if (this.isInvulnerable) return false;

    this.health--;
    window.updateGameData();
    if (this.health > 0) {
      this.scene.coroutines.start(this.invulnerabilityRoutine.bind(this));
    }
    return true;
  }

  *invulnerabilityRoutine() {
    this.isInvulnerable = true;
    for (let i = 0; i < 5; i++) {
      this.alpha = 0.3;
      yield 200;
      this.alpha = 1;
      yield 200;
    }
    this.isInvulnerable = false;
  }

  *shieldRoutine() {
    this.isInvulnerable = true;
    this.shield.setVisible(true);
    yield 3500;
    for (let i = 0; i < 4; i++) {
      this.shield.setVisible(false);
      yield 125;
      this.shield.setVisible(true);
      yield 125;
    }
    this.shield.setVisible(false);
    this.isInvulnerable = false;
  }

  collectPower() {
    if (this.hasMaxPower) return;
    this.power = Math.min(3, this.power + 1);
    this.hasMaxPower = this.power === 3;
    window.updateGameData();
  }

  die() {
    this.setTint(0xff0000);
    this.setVelocity(0, 0);
    this.shield.setVisible(false);
  }
}
