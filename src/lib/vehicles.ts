export type VehicleOption = {
  id: string;
  label: string;
  length: number;
  width: number;
};

export const VEHICLE_OPTIONS: VehicleOption[] = [
  { id: "sprinter", label: "Sprinter", length: 420, width: 170 },
  { id: "luton-van", label: "Luton Van", length: 480, width: 220 },
  { id: "7-5t-truck", label: "7.5T Truck", length: 650, width: 240 },
  { id: "18t-truck", label: "18T Truck", length: 770, width: 245 },
  { id: "13-6m-trailer", label: "13.6m Trailer", length: 1360, width: 245 },
  { id: "20-iso-container", label: "20' ISO Container", length: 589, width: 235 },
  { id: "40-iso-container", label: "40' ISO Container", length: 1205, width: 235 },
];

export const DEFAULT_VEHICLE_ID = "20-iso-container";
