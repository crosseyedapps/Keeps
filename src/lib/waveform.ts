export function downsampleLevels(levels: number[], targetCount: number): number[] {
  if (levels.length === 0) return [];
  if (levels.length <= targetCount) return levels;

  const bucketSize = levels.length / targetCount;
  const result: number[] = [];
  for (let i = 0; i < targetCount; i++) {
    const start = Math.floor(i * bucketSize);
    const end = Math.max(start + 1, Math.floor((i + 1) * bucketSize));
    let sum = 0;
    for (let j = start; j < end; j++) sum += levels[j];
    result.push(sum / (end - start));
  }
  return result;
}
