import { packLoads, type LoadItem } from "../src/lib/packing";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

function runCase(
  name: string,
  container: { length: number; width: number },
  loads: LoadItem[],
  expected: { total: number; fitted: number; unfitted: number },
) {
  const result = packLoads(container, loads, "maxside");

  assert(result.summary.totalItems === expected.total, `${name}: total mismatch`);
  assert(result.summary.fittedCount === expected.fitted, `${name}: fitted mismatch`);
  assert(result.summary.unfittedCount === expected.unfitted, `${name}: unfitted mismatch`);

  const fittedItems = result.items.filter((item) => item.fitted);
  const noOverlap = fittedItems.every((a, i) => {
    return fittedItems.slice(i + 1).every((b) => {
      if (a.x === null || a.y === null || b.x === null || b.y === null) {
        return true;
      }

      const overlapX = a.x < b.x + b.length && a.x + a.length > b.x;
      const overlapY = a.y < b.y + b.width && a.y + a.width > b.y;
      return !(overlapX && overlapY);
    });
  });

  assert(noOverlap, `${name}: overlap detected in fitted items`);

  console.log(
    `${name}: PASS (total=${result.summary.totalItems}, fitted=${result.summary.fittedCount}, unfitted=${result.summary.unfittedCount})`,
  );
}

runCase(
  "Reference 20' ISO example",
  { length: 589, width: 235 },
  [
    { id: "a", label: "#1", length: 120, width: 80, quantity: 1 },
    { id: "b", label: "#2", length: 120, width: 100, quantity: 1 },
    { id: "c", label: "#3", length: 120, width: 80, quantity: 1 },
  ],
  { total: 3, fitted: 3, unfitted: 0 },
);

runCase(
  "Constrained width example",
  { length: 300, width: 120 },
  [
    { id: "a", label: "#1", length: 150, width: 80, quantity: 1 },
    { id: "b", label: "#2", length: 150, width: 80, quantity: 1 },
    { id: "c", label: "#3", length: 150, width: 80, quantity: 1 },
  ],
  { total: 3, fitted: 2, unfitted: 1 },
);

console.log("All packing checks passed.");
