// summarise returns basic statistics for a dataset.
export function summarise(dataset) {
  let sum = 0;
  for (const v of dataset) sum += v;
  const mean = sum / dataset.size;

  let squares = 0;
  for (const v of dataset) squares += (v - mean) ** 2;

  return {
    count: dataset.size,
    mean: round(mean),
    stdDev: round(Math.sqrt(squares / dataset.size)),
    min: Math.min(...dataset),
    max: Math.max(...dataset),
  };
}

function round(n) {
  return Math.round(n * 100) / 100;
}
