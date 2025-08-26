import * as THREE from "three";

type BraidedOpts = {
  size?: number; // texture resolution
  repeatX?: number; // tiling around the cable
  repeatY?: number; // tiling along the cable
  strands?: number; // number of diagonal strands
  strandFill?: number; // fraction of strand width that is filled
  skew?: number; // diagonal slant
};

export function createBraidedMaterial(
  colorsIn: string | string[],
  opts: Partial<BraidedOpts> = {}
) {
  const {
    size = 1024,
    repeatX = 8,
    repeatY = 1,
    strands = 18,
    strandFill = 0.55,
    skew = 0.55,
  } = opts;

  // Normalize colors (always at least 2 for alternating pattern)
  let colors: string[];
  if (typeof colorsIn === "string") {
    colors = [colorsIn, colorsIn];
  } else if (Array.isArray(colorsIn) && colorsIn.length > 0) {
    colors = colorsIn.length === 1 ? [colorsIn[0], colorsIn[0]] : colorsIn;
  } else {
    colors = ["#888", "#888"];
  }

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const fract = (x: number) => x - Math.floor(x);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  const toRGB = (hex: string): [number, number, number] => {
    const c = new THREE.Color(hex);
    return [
      Math.round(c.r * 255),
      Math.round(c.g * 255),
      Math.round(c.b * 255),
    ];
  };

  const img = ctx.createImageData(size, size);
  const data = img.data;

  // Dark "gap" color between strands
  const avg = new THREE.Color(colors[0]).lerp(
    new THREE.Color(colors[colors.length - 1]),
    0.5
  );
  const gap: [number, number, number] = [avg.r * 40, avg.g * 40, avg.b * 40];

  const colorRGB: [number, number, number][] = colors.map(toRGB);
  const numColors: number = colorRGB.length;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;

      const t1 = (v + u * skew) * strands;
      const t2 = (v - u * skew) * strands;

      const i1 = Math.floor(t1);
      const i2 = Math.floor(t2);

      const p1 = fract(t1);
      const p2 = fract(t2);

      const in1 = p1 < strandFill;
      const in2 = p2 < strandFill;

      let r = gap[0],
        g = gap[1],
        b = gap[2];

      const topIs1 = ((i1 + i2) & 1) === 0;

      const shadeStrand = (p: number) => {
        const s = p / strandFill;
        return 0.65 + 0.35 * Math.cos((s - 0.5) * Math.PI);
      };

      if (in1 && (!in2 || topIs1)) {
        const col = colorRGB[Math.abs(i1) % numColors];
        const sh = shadeStrand(p1);
        r = mix(r, col[0], sh);
        g = mix(g, col[1], sh);
        b = mix(b, col[2], sh);
      } else if (in2) {
        const col = colorRGB[Math.abs(i2) % numColors];
        const sh = shadeStrand(p2) * (topIs1 ? 0.7 : 1.0);
        r = mix(r, col[0], sh);
        g = mix(g, col[1], sh);
        b = mix(b, col[2], sh);
      }

      const idx = (y * size + x) * 4;
      data[idx + 0] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  (map as any).colorSpace = (THREE as any).SRGBColorSpace ?? undefined;
  map.anisotropy = 16;

  return new THREE.MeshPhysicalMaterial({
    map,
    roughness: 0.55,
    metalness: 0.0,
    clearcoat: 0.6,
    clearcoatRoughness: 0.35,
  });
}
