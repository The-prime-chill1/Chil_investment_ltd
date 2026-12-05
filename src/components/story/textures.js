import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

export function seeded(value) {
  const number = Math.sin(value * 12.9898 + 47.78) * 43758.5453;
  return number - Math.floor(number);
}

export function finishTexture(finish, repeat = 1) {
  const canvas = document.createElement('canvas');
  const size = 96;
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  const tile = context.createImageData(size, size);
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const pixel = row * size + column;
      const grain = seeded(pixel) - 0.5;
      const drift = Math.cos(row * 0.12 + Math.sin(column * 0.087)) * Math.sin(column * 0.16);
      let tone = 240 + grain * 23 + drift * 6;
      if (finish === 'wood' || finish === 'floor') {
        const grainLine = Math.sin(column * 1.35 + Math.sin(row * 0.14)) * 4 + Math.sin(column * 0.42 + row * 0.05) * 7;
        const seams = finish === 'floor' && (column % 16 === 0 || (row + Math.floor(column / 16) * 17) % 48 === 0);
        tone = 230 + grainLine + grain * 10 - (seams ? 26 : 0);
      } else if (finish === 'water') {
        tone = 225 + Math.sin(row * 0.72 + Math.cos(column * 0.24) * 2) * 8 + drift * 11;
      } else if (finish === 'grass') {
        tone = 220 + grain * 45 + drift * 16;
      }
      tile.data[pixel * 4] = tile.data[pixel * 4 + 1] = tile.data[pixel * 4 + 2] = tone;
      tile.data[pixel * 4 + 3] = 255;
    }
  }
  context.putImageData(tile, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 4;
  return texture;
}
