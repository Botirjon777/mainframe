export interface CableOption {
    length: number; // in inches
    price: number;
  }
  
  export type CableType = "full" | "extension";

  export interface Cable {
    _id: string;
    modelName: string;
    name: string;
    slug: string;
    type: "fullLength" | "extension"; // new field
    wireCounts: number;
    options?: CableOption[]; // only for full-length
    extensionLength?: number; // only for extension (default 280mm)
    price?: number; // price for extension cable
    image?: string;
    active: boolean;
    inStock: number;
    createdAt?: Date;
  }
  
  export interface Comb {
    _id: string;
    name: string;
    modelName: string;
    slug: string;
    image: string;
    type: string;
    quantity: number;
    price: number;
    color: string;
  }
  
  export interface Connector {
    _id: string;
    name: string;
    image: string;
    modelName: string;
    slug: string;
    price: number;
    type: string;
    color: string;
    quantity: number;
  }
  
  export interface Product {
    _id: string;
    name: string;
    slug: string;
    price: number;
    cable: Cable;
    image: string,
    comb: Comb;
    connector: Connector;
    psu?: string | null;
    createdAt?: string; // if you expose it (currently `select: false`)
  }
  
  export interface Color {
    _id: string;
    name: string;
    hex: string;
    pattern?: string | null;
    active: boolean;
    category: "wire" | "comb" | "connector" | "general";
    createdAt: string;
    updatedAt: string;
  }
  
  export interface Prebuilt {
    _id: string;
    name: string;
    cable: Cable ;
    comb: Comb ;
    connector: Connector;
    price: number;
    inStock: number;
    image?: string;
    active: boolean;
  }

  export interface Coupon {
    _id?: string;
    code: string;
    description: string;
    discountType: string;
    discountValue?: number;   // % discount
    discountAmount?: number;    // fixed amount
    minPrice?: number;          // minimum order price
    maxUses: number;            // how many times it can be used in total
    usedCount: number;          // how many times used
    perUserLimit: number;      // max usage per email
    validFrom: string;          // ISO date string
    validUntil: string;            // ISO date string
    isActive: boolean;
  }
  
  export type ApplyCouponResponse = {
    success: boolean;
    discount: number;
    finalPrice: number;
    discountType: "percent" | "amount";
    discountValue: number;
    message: string;
  };
  