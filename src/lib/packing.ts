export type Container = {
  length: number;
  width: number;
};

export type LoadItem = {
  id: string;
  length: number;
  width: number;
  quantity: number;
  label?: string;
};

export type PackingSortMethod = "maxside";

export type PackedItem = {
  id: string;
  loadId: string;
  loadLabel: string;
  instance: number;
  originalLength: number;
  originalWidth: number;
  x: number | null;
  y: number | null;
  length: number;
  width: number;
  rotated: boolean;
  fitted: boolean;
};

export type PackingSummary = {
  totalItems: number;
  fittedCount: number;
  unfittedCount: number;
};

export type PackingResult = {
  items: PackedItem[];
  summary: PackingSummary;
};

type ExpandedLoad = {
  id: string;
  loadId: string;
  loadLabel: string;
  instance: number;
  length: number;
  width: number;
};

export const PACKING_SORT_METHODS: PackingSortMethod[] = ["maxside"];

function canPlace(
  container: Container,
  x: number,
  y: number,
  length: number,
  width: number,
): boolean {
  return x + length <= container.length && y + width <= container.width;
}

function expandLoads(loads: LoadItem[]): ExpandedLoad[] {
  const expanded: ExpandedLoad[] = [];

  loads.forEach((load, loadIndex) => {
    for (let instance = 0; instance < load.quantity; instance += 1) {
      expanded.push({
        id: `${load.id}-${instance + 1}`,
        loadId: load.id,
        loadLabel: load.label ?? `#${loadIndex + 1}`,
        instance: instance + 1,
        length: load.length,
        width: load.width,
      });
    }
  });

  return expanded;
}

function sortExpanded(loads: ExpandedLoad[], method: PackingSortMethod): ExpandedLoad[] {
  if (method === "maxside") {
    return [...loads].sort((a, b) => Math.max(b.length, b.width) - Math.max(a.length, a.width));
  }

  return [...loads];
}

export function packLoads(
  container: Container,
  loads: LoadItem[],
  sortMethod: PackingSortMethod = "maxside",
): PackingResult {
  const expanded = sortExpanded(expandLoads(loads), sortMethod);
  const items: PackedItem[] = [];

  let shelfY = 0;
  let shelfX = 0;
  let shelfHeight = 0;

  expanded.forEach((item) => {
    const fitsCurrentNoRotate = canPlace(container, shelfX, shelfY, item.length, item.width);
    const fitsCurrentRotate = canPlace(container, shelfX, shelfY, item.width, item.length);

    if (fitsCurrentNoRotate || fitsCurrentRotate) {
      const useRotated = !fitsCurrentNoRotate && fitsCurrentRotate;
      const placedLength = useRotated ? item.width : item.length;
      const placedWidth = useRotated ? item.length : item.width;

      items.push({
        id: item.id,
        loadId: item.loadId,
        loadLabel: item.loadLabel,
        instance: item.instance,
        originalLength: item.length,
        originalWidth: item.width,
        x: shelfX,
        y: shelfY,
        length: placedLength,
        width: placedWidth,
        rotated: useRotated,
        fitted: true,
      });

      shelfX += placedLength;
      shelfHeight = Math.max(shelfHeight, placedWidth);
      return;
    }

    const nextShelfY = shelfY + shelfHeight;
    const fitsNewNoRotate = canPlace(container, 0, nextShelfY, item.length, item.width);
    const fitsNewRotate = canPlace(container, 0, nextShelfY, item.width, item.length);

    if (fitsNewNoRotate || fitsNewRotate) {
      shelfY = nextShelfY;
      shelfX = 0;
      shelfHeight = 0;

      const useRotated = !fitsNewNoRotate && fitsNewRotate;
      const placedLength = useRotated ? item.width : item.length;
      const placedWidth = useRotated ? item.length : item.width;

      items.push({
        id: item.id,
        loadId: item.loadId,
        loadLabel: item.loadLabel,
        instance: item.instance,
        originalLength: item.length,
        originalWidth: item.width,
        x: shelfX,
        y: shelfY,
        length: placedLength,
        width: placedWidth,
        rotated: useRotated,
        fitted: true,
      });

      shelfX += placedLength;
      shelfHeight = Math.max(shelfHeight, placedWidth);
      return;
    }

    items.push({
      id: item.id,
      loadId: item.loadId,
      loadLabel: item.loadLabel,
      instance: item.instance,
      originalLength: item.length,
      originalWidth: item.width,
      x: null,
      y: null,
      length: item.length,
      width: item.width,
      rotated: false,
      fitted: false,
    });
  });

  const fittedCount = items.filter((item) => item.fitted).length;

  return {
    items,
    summary: {
      totalItems: items.length,
      fittedCount,
      unfittedCount: items.length - fittedCount,
    },
  };
}
