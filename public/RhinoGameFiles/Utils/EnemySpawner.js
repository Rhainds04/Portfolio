// Sends endless waves. Each wave uses one attack pattern and gets a bit harder.
class EnemySpawner {
  constructor(scene) {
    this.scene = scene;
    this.wavesCount = 0;
    this.lastPattern = null;

    this.patterns = [
      { name: 'WALLS', run: this.wallsWave },
      { name: 'RAIN', run: this.rainWave },
      { name: 'SNIPERS', run: this.aimedWave },
      { name: 'SPIRAL', run: this.spiralWave },
      { name: 'LASERS', run: this.laserWave },
    ];
  }

  get width() {
    return this.scene.scale.width;
  }

  get height() {
    return this.scene.scale.height;
  }

  // Screen-size factors: the game was tuned on a ~560px-wide area.
  // On a small phone screen, bullets are a bit slower and less dense so it stays fair.
  get sizeFactor() {
    return Phaser.Math.Clamp(Math.min(this.width, this.height) / 560, 0.7, 1.2);
  }

  get widthFactor() {
    return Phaser.Math.Clamp(this.width / 560, 0.6, 1.6);
  }

  // 1.0 on wave 1, +10% per wave, capped so it stays playable
  difficulty() {
    return Math.min(1 + (this.wavesCount - 1) * 0.1, 2.2);
  }

  start() {
    this.scene.coroutines.start(this.waveManager.bind(this));
  }

  //send a wave when the last one is over
  *waveManager() {
    yield 800;
    while (true) {
      this.wavesCount++;

      // First waves introduce each pattern once, then pick randomly (no repeats)
      let pattern;
      if (this.wavesCount <= this.patterns.length) {
        pattern = this.patterns[this.wavesCount - 1];
      } else {
        const choices = this.patterns.filter(p => p !== this.lastPattern);
        pattern = Phaser.Utils.Array.GetRandom(choices);
      }
      this.lastPattern = pattern;

      this.scene.announceWave(this.wavesCount, pattern.name);
      window.updateGameData();
      yield 1600;

      yield* pattern.run.call(this, this.difficulty());

      // Wait for the screen to clear (max 4 s), then give a short break
      let waited = 0;
      while (this.scene.enemies.countActive(true) > 0 && waited < 4000) {
        yield 100;
        waited += 100;
      }
      this.scene.addScore(50 * this.wavesCount);
      yield 1500;
    }
  }

  // ---------- helpers ----------

  bullet(x, y, angle, speed) {
    return new Enemy(this.scene, x, y, Math.cos(angle) * speed, Math.sin(angle) * speed);
  }

  hazardRect(x, y, w, h, fill, alpha = 1) {
    const rect = this.scene.add.rectangle(x, y, w, h, fill, alpha);
    this.scene.physics.add.existing(rect);
    this.scene.enemies.add(rect); // must be added before setting velocity
    rect.body.setAllowGravity(false);
    return rect;
  }

  blink(target, duration = 120) {
    this.scene.tweens.add({ targets: target, alpha: 0.15, duration, yoyo: true, repeat: -1 });
  }

  randomEdgePoint(inset = 12) {
    const w = this.width;
    const h = this.height;
    switch (Phaser.Math.Between(0, 3)) {
      case 0: return { x: Phaser.Math.Between(inset, w - inset), y: inset };
      case 1: return { x: Phaser.Math.Between(inset, w - inset), y: h - inset };
      case 2: return { x: inset, y: Phaser.Math.Between(inset, h - inset) };
      default: return { x: w - inset, y: Phaser.Math.Between(inset, h - inset) };
    }
  }

  // ---------- wave patterns ----------

  // Walls scroll in from the right with a gap to slip through
  *wallsWave(d) {
    const speed = 150 * d * Math.max(this.widthFactor, 0.75);
    const gap = Math.max(120, 210 - (d - 1) * 80);
    const count = Math.round(7 + 4 * d);
    let center = this.height / 2;

    for (let i = 0; i < count; i++) {
      const minC = gap / 2 + 15;
      const maxC = this.height - gap / 2 - 15;
      center = Phaser.Math.Clamp(center + Phaser.Math.Between(-120, 120), minC, maxC);
      this.spawnWall(this.width + 20, center, gap, speed);
      yield Math.max(700, 1400 / d);
    }
  }

  spawnWall(x, gapCenter, gap, speed) {
    const top = gapCenter - gap / 2;
    const bottomStart = gapCenter + gap / 2;
    const bottomHeight = this.height - bottomStart;
    const parts = [
      [top / 2, top],
      [bottomStart + bottomHeight / 2, bottomHeight],
    ];
    parts.forEach(([y, h]) => {
      if (h <= 0) return;
      const wall = this.hazardRect(x, y, 24, h, 0x0b2a06);
      wall.setStrokeStyle(3, 0x39ff14);
      wall.body.setVelocityX(-speed);
    });
  }

  // Bullets fall from the top
  *rainWave(d) {
    const duration = 11000;
    const interval = Math.max(110, 320 / d) / this.widthFactor; // fewer drops on narrow screens
    for (let t = 0; t < duration; t += interval) {
      const x = Phaser.Math.Between(10, this.width - 10);
      const angle = Math.PI / 2 + Phaser.Math.FloatBetween(-0.2, 0.2);
      this.bullet(x, -10, angle, Phaser.Math.Between(120, 170) * d * this.sizeFactor);
      yield interval;
    }
  }

  // A red marker blinks on an edge, then fires a burst at the player
  *aimedWave(d) {
    const shots = Math.round(6 + 3 * d);
    const speed = 190 * d * this.sizeFactor;
    const spread = d > 1.4 ? [-0.3, -0.15, 0, 0.15, 0.3] : [-0.18, 0, 0.18];

    for (let i = 0; i < shots; i++) {
      const p = this.randomEdgePoint();
      const marker = this.scene.add.image(p.x, p.y, 'warning');
      this.blink(marker, 90);
      yield 600;
      marker.destroy();

      const player = this.scene.player;
      const aim = Phaser.Math.Angle.Between(p.x, p.y, player.x, player.y);
      spread.forEach(offset => this.bullet(p.x, p.y, aim + offset, speed));
      yield Math.max(450, 1100 / d);
    }
  }

  // A turret appears away from the player and spins out bullet arms
  *spiralWave(d) {
    const player = this.scene.player;
    let x, y;
    for (let tries = 0; tries < 20; tries++) {
      x = Phaser.Math.Between(60, this.width - 60);
      y = Phaser.Math.Between(60, this.height - 60);
      if (Phaser.Math.Distance.Between(x, y, player.x, player.y) > 220 * this.sizeFactor) break;
    }

    const turret = this.scene.add.image(x, y, 'emitter').setAlpha(0);
    this.scene.tweens.add({ targets: turret, alpha: 1, duration: 600 });
    this.scene.tweens.add({ targets: turret, angle: 360, duration: 2000, repeat: -1 });
    yield 900;

    const arms = d > 1.5 ? 4 : 3;
    const interval = Math.max(140, 260 / d);
    const speed = 110 * d * this.sizeFactor;
    let angle = 0;
    for (let t = 0; t < 9000; t += interval) {
      for (let a = 0; a < arms; a++) {
        this.bullet(x, y, angle + (a * Math.PI * 2) / arms, speed);
      }
      angle += 0.28;
      yield interval;
    }

    this.scene.tweens.add({
      targets: turret,
      alpha: 0,
      duration: 400,
      onComplete: () => turret.destroy(),
    });
  }

  // Lines flash red as a warning, then become deadly beams for a moment
  *laserWave(d) {
    const count = Math.round(6 + 3 * d);
    for (let i = 0; i < count; i++) {
      this.scene.coroutines.start(this.laser.bind(this, Math.random() < 0.5));
      yield Math.max(450, 1000 / d);
    }
    yield 1300;
  }

  *laser(horizontal) {
    const thickness = 26;
    const w = this.width;
    const h = this.height;
    const pos = horizontal
      ? Phaser.Math.Between(thickness, h - thickness)
      : Phaser.Math.Between(thickness, w - thickness);
    const x = horizontal ? w / 2 : pos;
    const y = horizontal ? pos : h / 2;
    const bw = horizontal ? w : thickness;
    const bh = horizontal ? thickness : h;

    const warning = this.scene.add.rectangle(x, y, bw, bh).setStrokeStyle(2, 0xff3030);
    this.blink(warning, 110);
    yield 900;
    warning.destroy();

    const beam = this.hazardRect(x, y, bw, bh, 0xff3030, 0.9);
    yield 350;
    beam.destroy();
  }
}
