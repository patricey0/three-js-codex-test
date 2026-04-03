export interface Sample2D {
  x: number;
  y: number;
}

export function generatePoissonSamples(
  width: number,
  height: number,
  radius: number,
  maxAttempts = 20,
): Sample2D[] {
  const cellSize = radius / Math.SQRT2;
  const gridWidth = Math.ceil(width / cellSize);
  const gridHeight = Math.ceil(height / cellSize);
  const grid = new Array<Sample2D | null>(gridWidth * gridHeight).fill(null);

  const samples: Sample2D[] = [];
  const active: Sample2D[] = [];

  const origin = { x: Math.random() * width, y: Math.random() * height };
  samples.push(origin);
  active.push(origin);
  grid[Math.floor(origin.x / cellSize) + Math.floor(origin.y / cellSize) * gridWidth] = origin;

  while (active.length > 0) {
    const idx = Math.floor(Math.random() * active.length);
    const point = active[idx];
    let found = false;

    for (let i = 0; i < maxAttempts; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const distance = radius * (1 + Math.random());
      const candidate = {
        x: point.x + Math.cos(angle) * distance,
        y: point.y + Math.sin(angle) * distance,
      };

      if (candidate.x < 0 || candidate.y < 0 || candidate.x >= width || candidate.y >= height) continue;

      const gx = Math.floor(candidate.x / cellSize);
      const gy = Math.floor(candidate.y / cellSize);
      let valid = true;

      for (let oy = -2; oy <= 2 && valid; oy += 1) {
        for (let ox = -2; ox <= 2; ox += 1) {
          const nx = gx + ox;
          const ny = gy + oy;
          if (nx < 0 || ny < 0 || nx >= gridWidth || ny >= gridHeight) continue;
          const neighbor = grid[nx + ny * gridWidth];
          if (!neighbor) continue;
          const dx = neighbor.x - candidate.x;
          const dy = neighbor.y - candidate.y;
          if (dx * dx + dy * dy < radius * radius) {
            valid = false;
            break;
          }
        }
      }

      if (valid) {
        samples.push(candidate);
        active.push(candidate);
        grid[gx + gy * gridWidth] = candidate;
        found = true;
        break;
      }
    }

    if (!found) active.splice(idx, 1);
  }

  return samples;
}
