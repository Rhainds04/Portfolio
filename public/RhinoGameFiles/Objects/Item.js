// Power orb: bobs up and down until the player collects it
class Item extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'item');

    scene.add.existing(this);
    scene.physics.add.existing(this);
    scene.items.add(this);
    this.body.setAllowGravity(false);

    scene.tweens.add({
      targets: this,
      y: y - 6,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }
}
