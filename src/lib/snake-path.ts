const PATH_SEGMENTS = 48;

function snakeX(t: number, width: number, waveCount: number): number {
  const mid = width * 0.5;
  const amplitude = width * 0.38;
  const envelope = Math.sin(t * Math.PI);
  return (
    mid + amplitude * envelope * Math.sin(t * Math.PI * 2 * waveCount)
  );
}

function snakeDx(t: number, width: number, waveCount: number): number {
  const amplitude = width * 0.38;
  const envelope = Math.sin(t * Math.PI);
  const envelopeD = Math.PI * Math.cos(t * Math.PI);
  const wave = Math.sin(t * Math.PI * 2 * waveCount);
  const waveD =
    Math.PI * 2 * waveCount * Math.cos(t * Math.PI * 2 * waveCount);
  return amplitude * (envelopeD * wave + envelope * waveD);
}

function snakePoint(
  t: number,
  width: number,
  height: number,
  waveCount: number
) {
  return { x: snakeX(t, width, waveCount), y: t * height };
}

function snakeDerivative(
  t: number,
  width: number,
  height: number,
  waveCount: number
) {
  return { x: snakeDx(t, width, waveCount), y: height };
}

/** Hermite cubic-bezier path — C1 continuous smooth S-curve */
export function buildSnakePath(
  width: number,
  height: number,
  sectionCount: number
): string {
  const waveCount = sectionCount * 0.45;
  const dt = 1 / PATH_SEGMENTS;
  let d = "";

  for (let i = 0; i < PATH_SEGMENTS; i++) {
    const t0 = i * dt;
    const t1 = (i + 1) * dt;

    const p0 = snakePoint(t0, width, height, waveCount);
    const p1 = snakePoint(t1, width, height, waveCount);
    const m0 = snakeDerivative(t0, width, height, waveCount);
    const m1 = snakeDerivative(t1, width, height, waveCount);

    const cp1 = {
      x: p0.x + (m0.x * dt) / 3,
      y: p0.y + (m0.y * dt) / 3,
    };
    const cp2 = {
      x: p1.x - (m1.x * dt) / 3,
      y: p1.y - (m1.y * dt) / 3,
    };

    if (i === 0) {
      d = `M ${p0.x} ${p0.y}`;
    }
    d += ` C ${cp1.x} ${cp1.y} ${cp2.x} ${cp2.y} ${p1.x} ${p1.y}`;
  }

  return d;
}
