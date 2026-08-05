"use client";

import { useMemo, useState } from "react";
import { Check, Plus, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  PACKING_SORT_METHODS,
  packLoads,
  type LoadItem,
  type PackedItem,
  type PackingSortMethod,
} from "@/lib/packing";
import { DEFAULT_VEHICLE_ID, VEHICLE_OPTIONS } from "@/lib/vehicles";

type LoadGroup = {
  id: string;
  length: number;
  width: number;
  quantity: number;
};

type ColourMode = "single" | "multi";
type ViewMode = "2d" | "iso";

const MULTI_COLOUR_PALETTE = [
  "#f9a03f",
  "#f7c59f",
  "#f4e9cd",
  "#adc178",
  "#6c9a8b",
  "#89b0ae",
  "#bee3db",
] as const;

function formatVehicleDimensions(length: number, width: number) {
  return `${length} x ${width} cm`;
}

function getLabelText(item: PackedItem, showNumber: boolean, showDimensions: boolean) {
  const parts: string[] = [];

  if (showNumber) {
    parts.push(item.loadLabel);
  }

  if (showDimensions) {
    parts.push(`${item.originalLength}x${item.originalWidth}`);
  }

  return parts;
}

function BoxLabel({
  item,
  showNumber,
  showDimensions,
}: {
  item: PackedItem;
  showNumber: boolean;
  showDimensions: boolean;
}) {
  if (!showNumber && !showDimensions) {
    return null;
  }

  if (item.x === null || item.y === null) {
    return null;
  }

  const boxIsTooSmall = item.length < 80 || item.width < 45;
  if (boxIsTooSmall) {
    return null;
  }

  const lines = getLabelText(item, showNumber, showDimensions);
  if (!lines.length) {
    return null;
  }

  const cx = item.x + item.length / 2;
  const cy = item.y + item.width / 2;

  if (lines.length === 1) {
    return (
      <text
        x={cx}
        y={cy}
        fill="#0b1b33"
        fontSize={Math.max(12, Math.min(item.width * 0.3, 24))}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="middle"
      >
        {lines[0]}
      </text>
    );
  }

  const lineHeight = Math.max(12, Math.min(item.width * 0.24, 20));
  return (
    <text
      x={cx}
      y={cy - lineHeight * 0.35}
      fill="#0b1b33"
      fontSize={lineHeight}
      fontWeight={700}
      textAnchor="middle"
      dominantBaseline="middle"
    >
      <tspan x={cx} dy="0">
        {lines[0]}
      </tspan>
      <tspan x={cx} dy={lineHeight * 1.05}>
        {lines[1]}
      </tspan>
    </text>
  );
}

export default function LoadCalculatorPage() {
  const [inputLength, setInputLength] = useState("120");
  const [inputWidth, setInputWidth] = useState("80");
  const [inputQuantity, setInputQuantity] = useState("1");
  const [inputError, setInputError] = useState("");

  const [loads, setLoads] = useState<LoadGroup[]>([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(DEFAULT_VEHICLE_ID);
  const [sortMethod, setSortMethod] = useState<PackingSortMethod>("maxside");
  const [colourMode, setColourMode] = useState<ColourMode>("single");
  const [showLoadNumber, setShowLoadNumber] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("2d");

  const selectedVehicle =
    VEHICLE_OPTIONS.find((vehicle) => vehicle.id === selectedVehicleId) ?? VEHICLE_OPTIONS[0];

  const packingInput: LoadItem[] = useMemo(
    () =>
      loads.map((load, index) => ({
        id: load.id,
        length: load.length,
        width: load.width,
        quantity: load.quantity,
        label: `#${index + 1}`,
      })),
    [loads],
  );

  const packingResult = useMemo(
    () =>
      packLoads(
        { length: selectedVehicle.length, width: selectedVehicle.width },
        packingInput,
        sortMethod,
      ),
    [selectedVehicle.length, selectedVehicle.width, packingInput, sortMethod],
  );

  const fittedByLoadId = useMemo(() => {
    const fittedCount = new Map<string, number>();

    packingResult.items.forEach((item) => {
      if (item.fitted) {
        fittedCount.set(item.loadId, (fittedCount.get(item.loadId) ?? 0) + 1);
      }
    });

    return fittedCount;
  }, [packingResult.items]);

  const fittedItems = useMemo(
    () => packingResult.items.filter((item) => item.fitted),
    [packingResult.items],
  );

  function addLoad(length: number, width: number, quantity: number) {
    if (length <= 0 || width <= 0 || quantity <= 0) {
      setInputError("Length, width, and quantity must be positive numbers.");
      return;
    }

    setInputError("");
    setLoads((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        length,
        width,
        quantity,
      },
    ]);
  }

  function handleAddFromInputs() {
    const length = Number(inputLength);
    const width = Number(inputWidth);
    const quantity = Number(inputQuantity);

    if (
      !Number.isFinite(length) ||
      !Number.isFinite(width) ||
      !Number.isFinite(quantity) ||
      length <= 0 ||
      width <= 0 ||
      quantity <= 0
    ) {
      setInputError("Length, width, and quantity must be positive numbers.");
      return;
    }

    addLoad(length, width, Math.floor(quantity));
  }

  function handleDeleteLoad(loadId: string) {
    setLoads((previous) => previous.filter((load) => load.id !== loadId));
  }

  function handleReset() {
    setLoads([]);
    setInputLength("120");
    setInputWidth("80");
    setInputQuantity("1");
    setInputError("");
    setSelectedVehicleId(DEFAULT_VEHICLE_ID);
    setSortMethod("maxside");
    setColourMode("single");
    setShowLoadNumber(true);
    setShowDimensions(true);
    setViewMode("2d");
  }

  return (
    <div>
      <PageHeader
        title="Load Calculator"
        description="Plan 2D floor-space packing for common vehicles and containers using a fast shelf-packing heuristic."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-wrap space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Packing Tool"
              text="2D Load Packing Calculator"
              highlight="2D"
              align="left"
            />
            <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base">
              Add your loads, choose a vehicle, and instantly see how many items fit in the available floor area.
              This tool uses a shelf-based placement heuristic for practical planning.
            </p>
          </Reveal>

          <div className="grid gap-7 lg:grid-cols-2 lg:items-start">
            <Reveal className="h-full">
              <article className="h-full rounded-3xl border border-slate-200 bg-[var(--atl-soft)] p-6 shadow-sm sm:p-7">
                <h2 className="text-xl font-semibold text-[var(--atl-navy)]">1. Add your loads</h2>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <label className="space-y-1.5">
                    <span className="text-sm font-medium text-slate-700">Length (cm)</span>
                    <input
                      type="number"
                      min={1}
                      step="1"
                      value={inputLength}
                      onChange={(event) => setInputLength(event.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-[var(--atl-orange)]"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-sm font-medium text-slate-700">Width (cm)</span>
                    <input
                      type="number"
                      min={1}
                      step="1"
                      value={inputWidth}
                      onChange={(event) => setInputWidth(event.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-[var(--atl-orange)]"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-sm font-medium text-slate-700">Quantity</span>
                    <input
                      type="number"
                      min={1}
                      step="1"
                      value={inputQuantity}
                      onChange={(event) => setInputQuantity(event.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-[var(--atl-orange)]"
                    />
                  </label>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAddFromInputs}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--atl-orange)] px-6 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-300/45"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                  {inputError ? <p className="text-sm font-medium text-red-600">{inputError}</p> : null}
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => addLoad(120, 80, 1)}
                    className="rounded-full border border-[var(--atl-orange)]/60 bg-white px-4 py-2 text-sm font-medium text-[var(--atl-navy)] transition hover:border-[var(--atl-orange)] hover:bg-[var(--atl-orange)]/10"
                  >
                    + Euro Pallet 120x80cm
                  </button>
                  <button
                    type="button"
                    onClick={() => addLoad(120, 100, 1)}
                    className="rounded-full border border-[var(--atl-orange)]/60 bg-white px-4 py-2 text-sm font-medium text-[var(--atl-navy)] transition hover:border-[var(--atl-orange)] hover:bg-[var(--atl-orange)]/10"
                  >
                    + Standard Pallet 120x100cm
                  </button>
                </div>

                <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-3 py-2.5">#</th>
                        <th className="px-3 py-2.5">Length (cms)</th>
                        <th className="px-3 py-2.5">Width (cms)</th>
                        <th className="px-3 py-2.5">Quantity</th>
                        <th className="px-3 py-2.5">Fitted</th>
                        <th className="px-3 py-2.5 text-right">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {loads.length ? (
                        loads.map((load, index) => {
                          const fittedCount = fittedByLoadId.get(load.id) ?? 0;
                          const allFit = fittedCount === load.quantity;
                          const noneFit = fittedCount === 0;

                          return (
                            <tr key={load.id} className="text-slate-700">
                              <td className="px-3 py-2.5 font-medium">{index + 1}</td>
                              <td className="px-3 py-2.5">{load.length}</td>
                              <td className="px-3 py-2.5">{load.width}</td>
                              <td className="px-3 py-2.5">{load.quantity}</td>
                              <td className="px-3 py-2.5">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                    allFit
                                      ? "bg-emerald-50 text-emerald-700"
                                      : noneFit
                                        ? "bg-red-50 text-red-700"
                                        : "bg-amber-50 text-amber-700"
                                  }`}
                                >
                                  {allFit ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                                  {fittedCount}/{load.quantity}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteLoad(load.id)}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                                  aria-label={`Delete load ${index + 1}`}
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-3 py-8 text-center text-slate-500">
                            No loads added yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-[var(--atl-navy)] transition hover:border-[var(--atl-orange)] hover:text-[var(--atl-orange)]"
                  >
                    Reset
                  </button>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.08} className="h-full">
              <article className="h-full rounded-3xl border border-slate-200 bg-[var(--atl-soft)] p-6 shadow-sm sm:p-7">
                <h2 className="text-xl font-semibold text-[var(--atl-navy)]">2. Select vehicle and settings</h2>

                <div className="mt-6 grid gap-5">
                  <label className="space-y-1.5">
                    <span className="text-sm font-medium text-slate-700">Vehicle</span>
                    <select
                      value={selectedVehicleId}
                      onChange={(event) => setSelectedVehicleId(event.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-[var(--atl-orange)]"
                    >
                      {VEHICLE_OPTIONS.map((vehicle) => (
                        <option key={vehicle.id} value={vehicle.id}>
                          {vehicle.label} - {formatVehicleDimensions(vehicle.length, vehicle.width)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-sm font-medium text-slate-700">Sorting Method</span>
                    <select
                      value={sortMethod}
                      onChange={(event) => setSortMethod(event.target.value as PackingSortMethod)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-[var(--atl-orange)]"
                    >
                      {PACKING_SORT_METHODS.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-sm font-medium text-slate-700">Display Colour</span>
                    <select
                      value={colourMode}
                      onChange={(event) => setColourMode(event.target.value as ColourMode)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-[var(--atl-orange)]"
                    >
                      <option value="single">Single Colour</option>
                      <option value="multi">Multi Colour</option>
                    </select>
                  </label>

                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-medium text-slate-700">Labels</p>
                    <div className="mt-3 flex flex-wrap gap-5">
                      <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={showLoadNumber}
                          onChange={(event) => setShowLoadNumber(event.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-[var(--atl-orange)] focus:ring-[var(--atl-orange)]"
                        />
                        Load Number
                      </label>
                      <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={showDimensions}
                          onChange={(event) => setShowDimensions(event.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-[var(--atl-orange)] focus:ring-[var(--atl-orange)]"
                        />
                        Dimensions
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-medium text-slate-700">Summary</p>
                  <div className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-3">
                    <p>
                      Total items: <span className="font-semibold text-[var(--atl-navy)]">{packingResult.summary.totalItems}</span>
                    </p>
                    <p>
                      Fitted: <span className="font-semibold text-emerald-700">{packingResult.summary.fittedCount}</span>
                    </p>
                    <p>
                      Unfitted: <span className="font-semibold text-red-700">{packingResult.summary.unfittedCount}</span>
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[var(--atl-soft)] py-16 sm:py-20">
        <div className="section-wrap">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <SectionHeading text="Visualization" highlight="2D" align="left" />
              <div className="inline-flex rounded-full border border-slate-300 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("2d")}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                    viewMode === "2d"
                      ? "bg-[var(--atl-navy)] text-white"
                      : "text-slate-600 hover:text-[var(--atl-orange)]"
                  }`}
                >
                  2D
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("iso")}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                    viewMode === "iso"
                      ? "bg-[var(--atl-navy)] text-white"
                      : "text-slate-600 hover:text-[var(--atl-orange)]"
                  }`}
                >
                  3D Style
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <p className="mb-4 text-sm text-slate-600">
                {selectedVehicle.label}: {selectedVehicle.length} x {selectedVehicle.width} cm
              </p>

              <div
                className="mx-auto w-full max-w-[1100px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 transition duration-300"
                style={{
                  transform:
                    viewMode === "iso"
                      ? "perspective(1400px) rotateX(34deg) rotateZ(-14deg) scale(0.95)"
                      : "none",
                  transformOrigin: "center",
                }}
              >
                <svg
                  viewBox={`0 0 ${selectedVehicle.length} ${selectedVehicle.width}`}
                  className="h-auto w-full"
                  role="img"
                  aria-label="2D load packing visualization"
                >
                  <rect
                    x={0}
                    y={0}
                    width={selectedVehicle.length}
                    height={selectedVehicle.width}
                    fill="#f8fafc"
                    stroke="#0b1b33"
                    strokeWidth={4}
                    rx={14}
                    ry={14}
                  />

                  {fittedItems.map((item, index) => {
                    if (item.x === null || item.y === null) {
                      return null;
                    }

                    const fillColour =
                      colourMode === "single"
                        ? "#f7941d"
                        : MULTI_COLOUR_PALETTE[index % MULTI_COLOUR_PALETTE.length];

                    return (
                      <g key={item.id}>
                        <rect
                          x={item.x}
                          y={item.y}
                          width={item.length}
                          height={item.width}
                          rx={10}
                          ry={10}
                          fill={fillColour}
                          fillOpacity={0.9}
                          stroke="#0b1b33"
                          strokeOpacity={0.35}
                          strokeWidth={2}
                        />
                        <BoxLabel
                          item={item}
                          showNumber={showLoadNumber}
                          showDimensions={showDimensions}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
