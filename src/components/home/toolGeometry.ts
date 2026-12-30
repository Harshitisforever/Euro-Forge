import * as THREE from "three";

/** One cross-section of a forged part: distance along Y, radius, and how hexagonal it is (0 round, 1 hexagon). */
export type Section = [y: number, radius: number, hex?: number];

const SIDES = 96;
const HEX = Math.PI / 3;

/** Radius of a hexagon (corner radius 1) at an angle. */
function hexRadius(theta: number) {
  const local = ((theta % HEX) + HEX) % HEX;
  return Math.cos(HEX / 2) / Math.cos(local - HEX / 2);
}

/** Replaces hard steps in a profile with small fillets, so edges catch the light like forged steel. */
function soften(sections: Section[], fillet: number): Required<Section>[] {
  const full = sections.map(([y, r, h = 0]) => [y, r, h] as Required<Section>);
  const out: Required<Section>[] = [full[0]];
  for (let i = 1; i < full.length - 1; i += 1) {
    const [a, b, c] = [full[i - 1], full[i], full[i + 1]];
    const toward = (p: Required<Section>) => {
      const k = Math.min(0.5, fillet / (Math.hypot(p[0] - b[0], p[1] - b[1]) || 1));
      return b.map((v, n) => v + (p[n] - v) * k) as Required<Section>;
    };
    const [start, end] = [toward(a), toward(c)];
    for (let s = 0; s <= 5; s += 1) {
      const t = s / 5;
      out.push(b.map((v, n) => (1 - t) ** 2 * start[n] + 2 * t * (1 - t) * v + t * t * end[n]) as Required<Section>);
    }
  }
  out.push(full[full.length - 1]);
  return out;
}

/** Lofts a solid skin along Y through the given sections. */
export function loft(sections: Section[], fillet = 0.035) {
  const rings = soften(sections, fillet);
  const position: number[] = [];
  const index: number[] = [];
  rings.forEach(([y, r, h]) => {
    for (let s = 0; s < SIDES; s += 1) {
      const theta = (s / SIDES) * Math.PI * 2;
      const radius = r * (1 - h + h * hexRadius(theta));
      position.push(Math.cos(theta) * radius, y, Math.sin(theta) * radius);
    }
  });
  for (let i = 0; i < rings.length - 1; i += 1) {
    for (let s = 0; s < SIDES; s += 1) {
      const next = (s + 1) % SIDES;
      const [a, b, c, d] = [i * SIDES + s, i * SIDES + next, (i + 1) * SIDES + s, (i + 1) * SIDES + next];
      index.push(a, c, b, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** Flat end face with a hexagon opening, facing +Y. */
export function hexRim(outer: number, hole: number, outerIsHex = false) {
  const trace = (path: THREE.Path, radius: number, hex: boolean) => {
    const steps = hex ? 6 : SIDES;
    for (let s = 0; s <= steps; s += 1) {
      const theta = (s / steps) * Math.PI * 2;
      const [x, y] = [Math.cos(theta) * radius, Math.sin(theta) * radius];
      if (s === 0) path.moveTo(x, y); else path.lineTo(x, y);
    }
    return path;
  };
  const shape = new THREE.Shape();
  trace(shape, outer, outerIsHex);
  shape.holes.push(trace(new THREE.Path(), hole, true));
  return new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
}

/** Six flat inner walls of a socket, from y = 0 down to -depth. */
export function hexBore(radius: number, depth: number) {
  const geometry = new THREE.CylinderGeometry(radius, radius, depth, 6, 1, true).rotateY(Math.PI / 6).translate(0, -depth / 2, 0).toNonIndexed();
  geometry.computeVertexNormals();
  return geometry;
}

/** Point on a tube of the given radius (axis Y), looking from +Z, at an offset from the hole centre. */
function onTube(tube: number, x: number, y: number) {
  return new THREE.Vector3(x, y, Math.sqrt(Math.max(tube * tube - x * x, 0)));
}

/** Dark patch that reads as a drilled opening in a tube. */
export function holePatch(tube: number, hole: number) {
  const ring = new THREE.RingGeometry(0.0001, hole, 48, 10);
  const position = ring.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const p = onTube(tube + 0.004, position.getX(i), position.getY(i));
    position.setXYZ(i, p.x, p.y, p.z);
  }
  ring.computeVertexNormals();
  return ring;
}

/** Rounded lip around a drilled opening. */
export function holeLip(tube: number, hole: number) {
  const points = Array.from({ length: 48 }, (_, i) => {
    const theta = (i / 48) * Math.PI * 2;
    return onTube(tube, Math.cos(theta) * hole, Math.sin(theta) * hole);
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), 96, 0.014, 8, true);
}

/** Round bar that follows straight runs joined by smooth bends. */
export function bentBar(points: [number, number, number][], radius: number, bend: number) {
  const v = points.map((p) => new THREE.Vector3(...p));
  const path = new THREE.CurvePath<THREE.Vector3>();
  let from = v[0];
  for (let i = 1; i < v.length - 1; i += 1) {
    const enter = v[i].clone().add(v[i - 1].clone().sub(v[i]).setLength(bend));
    const leave = v[i].clone().add(v[i + 1].clone().sub(v[i]).setLength(bend));
    path.add(new THREE.LineCurve3(from, enter));
    path.add(new THREE.QuadraticBezierCurve3(enter, v[i], leave));
    from = leave;
  }
  path.add(new THREE.LineCurve3(from, v[v.length - 1]));
  return new THREE.TubeGeometry(path, 160, radius, 40, false);
}
