import type { DieFace } from '../types/common';

export function evaluate421(dice: [DieFace, DieFace, DieFace]): { value: number; label: string } {
  const s = [...dice].sort((a, b) => b - a) as [DieFace, DieFace, DieFace];
  if (s[0] === 4 && s[1] === 2 && s[2] === 1) return { value: 1000, label: '4-2-1 🎯' };
  if (s[0] === s[1] && s[1] === s[2]) {
    const v = s[0] === 1 ? 700 : s[0] * 100;
    return { value: v, label: `Drilling ${s[0]}` };
  }
  const v = s[0] * 100 + s[1] * 10 + s[2];
  return { value: v, label: `${s[0]}-${s[1]}-${s[2]}` };
}
