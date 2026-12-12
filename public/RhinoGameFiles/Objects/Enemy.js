// A bullet that hurts the player. Walls and lasers are rectangles (see EnemySpawner).
class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, vx, vy) {
    super(scene, x, y, 'bullet');

    scene.add.existing(this);
    scene.physics.add.existing(this);
    scene.enemies.add(this); // must be added before setting velocity

    const radius = 5;
    this.body.setCircle(radius, this.width / 2 - radius, this.height / 2 - radius);
    this.body.setAllowGravity(false);
    this.setVelocity(vx, vy);
  }
}
