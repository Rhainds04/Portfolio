// Pixel-art textures generated in code ('.' = transparent).
// To use your own art later, load a PNG with the same key in GameScene.preload().
const RHINO_SKINS = [
  { id: 'green', name: 'Classic', color: '#39FF14', eyes: '#FF0000', unlockWave: 0 },
  { id: 'white', name: 'Ghost', color: '#FFFFFF', eyes: '#FF0000', unlockWave: 0 },
  { id: 'cyan', name: 'Ice', color: '#00E5FF', eyes: '#FF00AA', unlockWave: 3 },
  { id: 'red', name: 'Rage', color: '#FF3030', eyes: '#FFFFFF', unlockWave: 6 },
  { id: 'gold', name: 'Golden', color: '#FFD700', eyes: '#FF0000', unlockWave: 10 },
];

const Textures = {
  player: [
    '.....11.....',
    '.....11.....',
    '..1..11..1..',
    '.111.11.111.',
    '.1111111111.',
    '.1131111311.',
    '.1111111111.',
    '..11111111..',
    '..11.11.11..',
    '...111111...',
    '....1111....',
  ],
  orb: ['...1...', '..121..', '.12221.', '1222221', '.12221.', '..121..', '...1...'],
  bullet: ['.111.', '11211', '12221', '11211', '.111.'],
  warning: ['..1..', '..1..', '..1..', '.....', '..1..'],
  heart: ['.11.11.', '1111111', '1111111', '.11111.', '..111..', '...1...'],
  pip: ['.111.', '11111', '11111', '11111', '.111.'],
  emitter: [
    '..11111..',
    '.1.....1.',
    '1..111..1',
    '1.1.2.1.1',
    '1.12221.1',
    '1.1.2.1.1',
    '1..111..1',
    '.1.....1.',
    '..11111..',
  ],

  generateAll(scene) {
    const make = (key, data, palette, pixelWidth = 3) => {
      if (!scene.textures.exists(key)) {
        scene.textures.generate(key, { data, palette, pixelWidth });
      }
    };

    RHINO_SKINS.forEach(skin =>
      make('player_' + skin.id, this.player, { 1: skin.color, 3: skin.eyes })
    );
    make('item', this.orb, { 1: '#39FF14', 2: '#FFFFFF' });
    make('bullet', this.bullet, { 1: '#FFFFFF', 2: '#39FF14' });
    make('warning', this.warning, { 1: '#FF3030' }, 4);
    make('emitter', this.emitter, { 1: '#FF3030', 2: '#FFFFFF' }, 4);
    make('heart', this.heart, { 1: '#FF3030' }, 3);
    make('pip', this.pip, { 1: '#39FF14' }, 3);
  },
};
