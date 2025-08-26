// Stronger enums
export type CableType = "extension" | "fullLength";
export type ConnectorOrientation = "inside" | "outside";
export type CombType = "stealth" | "overkill" | "clickwerk";
export type ProductType = "cables" | "combs" | "connectors";

export interface ProductMeta {
  id: string;
  name: string;
  type: ProductType;
}

export interface WireColor {
  hex: string;
  pattern?: "solid" | "striped";
}

export interface ConfiguratorState {
  // Cable info
  cableType: CableType;                        // Extension or full length
  selectedCableOption: string;                 // e.g. Opt_24pinEx_e, Opt_24pinFL_e
  cableLength: string;                         // e.g. 30cm, 60cm, etc.
  wireCount: number;                           // Dynamic wire count (matches cableColors length)
  cableColors: WireColor[];                       // Indexed by wire order

  // Comb info
  combType: CombType;
  combQuantity: number;                        // 1–10
  combColor: string;

  // Connector info
  connectorColor: string;
  connectorOrientation: ConnectorOrientation;

  // Power supply info
  powerSupplyBrand: string;
  powerSupplySeries: string;

  // Motherboard info (simplified to one string)
  motherboard: string;

  // Production info
  processingTime?: string;

  // General product meta (optional)
  product?: ProductMeta;
}

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  pattern?: "solid" | "striped";
}

export interface ConfigOption {
  id: string;
  label: string;
  value: string;
}

// Default config for Extension cables
export const defaultExtensionConfig: ConfiguratorState = {
  cableType: "extension",
  selectedCableOption: "Opt_4pinEx_e",
  cableLength: "26in", // fixed, comes from backend
  wireCount: 2,
  cableColors: [
    { hex: "#00ff00", pattern: "solid" },
    { hex: "#ff0000", pattern: "solid" },
  ],

  combType: "stealth",
  combQuantity: 1,
  combColor: "#000000",

  connectorColor: "#000000",
  connectorOrientation: "inside",

  powerSupplyBrand: "asus",
  powerSupplySeries: "",
  motherboard: "",

  processingTime: "5days",
};

// Default config for Full-Length cables
export const defaultFullLengthConfig: ConfiguratorState = {
  cableType: "fullLength",
  selectedCableOption: "Opt_4pinFL_e",
  cableLength: "14", // 👈 will be overwritten with first available option
  wireCount: 2,
  cableColors: [
    { hex: "#00ff00", pattern: "solid" },
    { hex: "#ff0000", pattern: "solid" },
  ],

  combType: "stealth",
  combQuantity: 1,
  combColor: "#000000",

  connectorColor: "#000000",
  connectorOrientation: "inside",

  powerSupplyBrand: "asus",
  powerSupplySeries: "",
  motherboard: "",

  processingTime: "rush",
};


// Database entity types
export interface CableOption {
  _id: string;
  length: number;   // in cm or inches depending on system
  price: number;
}

export interface CableBase {
  _id: string;
  name: string;
  wireCounts: number;
  modelName: string;
  slug: string;
  active: boolean;
  inStock: number;
  createdAt?: string;
}

export interface ExtensionCable extends CableBase {
  type: "extension";
  length: number;   // fixed single length
  price: number;    // fixed price
  extensionLength?: number;
}

export interface CableOption {
  _id: string;
  length: number;
  price: number;
}

export interface FullLengthCable extends CableBase {
  type: "fullLength";
  options: CableOption[];  // multiple options
}

export type Cable = ExtensionCable | FullLengthCable;



export interface Comb {
  _id: string;
  name: string;
  type: CombType; // 🔄 matches enum
  quantity: number;
  price: number;
  color: string;
  active: boolean;
  inStock: number;
  modelName: string;
  slug: string;
}

export interface Connector {
  _id: string;
  name: string;
  price: number;
  type: ConnectorOrientation; // 🔄 matches enum
  color: string;
  quantity: number;
  active: boolean;
  inStock: number;
  modelName: string;
  slug: string;
}

export interface Color {
  _id: string;
  name: string;
  hex: string;
  pattern: string;
  category: string;
  active: boolean;
}

// Legacy exports for old configurator (will be removed later)
export const colorOptions: ColorOption[] = [
  { id: "green", name: "Green", hex: "#00ff00" },
  { id: "blue", name: "Blue", hex: "#0080ff" },
  { id: "red", name: "Red", hex: "#ff0000" },
  { id: "black", name: "Black", hex: "#000000" },
];

export const extensionCableOptions: ConfigOption[] = [
  { id: "Opt_4pinEx_e", label: "4-pin Extension", value: "Opt_4pinEx_e" },
];

export const fullLengthCableOptions: ConfigOption[] = [
  { id: "Opt_4pinFL_e", label: "4-pin Full-Length", value: "Opt_4pinFL_e" },
];

export const combTypeOptions: ConfigOption[] = [
  { id: "stealth", label: "Stealth", value: "stealth" },
  { id: "overkill", label: "Overkill", value: "overkill" },
  { id: "clickwerk", label: "Clickwerk", value: "clickwerk" },
];

// Comb quantity options (1-10) - UI specific
export const combQuantityOptions: ConfigOption[] = Array.from(
  { length: 10 },
  (_, i) => ({
    id: `${i + 1}`,
    label: `${i + 1} Comb${i > 0 ? "s" : ""}`,
    value: `${i + 1}`,
  })
);
