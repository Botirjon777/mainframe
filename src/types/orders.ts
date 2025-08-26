export interface Order {
    _id: string;
    userId: {
      _id: string;
      name: string;
      email: string;
    };
    cableType: string;
    cableLength: string;
    cableModel: string;
    wireCount: number;
    wireColors: Array<{
      wireIndex: number;
      colorName: string;
      colorHex: string;
    }>;
    combType: string;
    combQuantity: number;
    combColorName: string;
    connectorType: string;
    connectorColorName: string;
    totalPrice: number;
    status:
      | "pending"
      | "paid"
      | "processing"
      | "shipped"
      | "delivered"
      | "canceled";
    customerInfo: {
      name: string;
      email: string;
      phone: string;
      address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
      };
    };
    couponInfo?: {
      code: string;
      discountType: string;
      discountValue: number;
      discountAmount: number;
    };
    createdAt: string;
    updatedAt: string;
  }