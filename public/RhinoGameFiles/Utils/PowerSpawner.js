class PowerSpawner {
  constructor(scene) {
    this.scene = scene;
    this.spawnInterval = 5000;
  }

  start() {
    this.scene.coroutines.start(this.spawnLoop.bind(this));
  }

  *spawnLoop() {
    while (true) {
      yield this.spawnInterval;

      const player = this.scene.player;
      const orbOnScene = this.scene.items.countActive(true) > 0;
      if (!orbOnScene && !player.hasMaxPower) {
        this.spawnPowerItem();
      }
    }
  }

  spawnPowerItem() {
    const { width, height } = this.scene.scale;
    const player = this.scene.player;
    let x, y;
    // Don't spawn right on top of the player
    for (let tries = 0; tries < 10; tries++) {
      x = Phaser.Math.Between(30, width - 30);
      y = Phaser.Math.Between(30, height - 30);
      if (Phaser.Math.Distance.Between(x, y, player.x, player.y) > 120) break;
    }
    new Item(this.scene, x, y);
  }
}
