// Runs generator functions over time: `yield 500` waits 500 ms,
// `yield* otherGenerator()` runs another coroutine inline.
class CoroutineSystem {
  constructor(scene) {
    this.scene = scene;
    this.coroutines = new Map();
    this.nextId = 0;
    this.paused = false;

    // Hook into the scene's update loop (and clean up when the scene restarts)
    scene.events.on('update', this.onUpdate, this);
    scene.events.once('shutdown', this.destroy, this);
  }

  onUpdate(time, delta) {
    if (!this.paused) this.update(delta);
  }

  update(delta) {
    for (const [id, coroutine] of this.coroutines.entries()) {
      if (coroutine.delay > 0) {
        coroutine.delay -= delta;
        continue;
      }

      const result = coroutine.generator.next();

      if (result.done) {
        this.coroutines.delete(id);
        continue;
      }

      if (typeof result.value === 'number') {
        coroutine.delay = result.value;
      }
    }
  }

  start(generatorFn) {
    const id = this.nextId++;
    this.coroutines.set(id, {
      generator: generatorFn(),
      delay: 0,
    });
    return id;
  }

  stop(id) {
    return this.coroutines.delete(id);
  }

  stopAll() {
    this.coroutines.clear();
  }

  destroy() {
    this.stopAll();
    this.scene.events.off('update', this.onUpdate, this);
  }
}
