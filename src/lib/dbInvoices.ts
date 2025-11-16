// INVOICES
export interface IInvoiceItem {
  type: string;
  description: string;
  amount: number;
}

export interface IInvoiceContract {
  id: string;
  unit: { code: string };
  tenant: { full_name: string };
}

export interface IInvoice {
  id: string;
  cycle_month: string;
  status: string;
  total_amount: number;
  issued_at: string;
  due_at: string;
  paid_at?: string;
  contract: IInvoiceContract;
  items: IInvoiceItem[];
}
export const dbInvoices = [
  {
    id: "iv1",
    cycle_month: "2024-11-01",
    status: "issued",
    total_amount: 7800000,
    issued_at: "2024-10-25T08:00:00Z",
    due_at: "2024-11-05T23:59:59Z",
    contract: {
      id: "ct1",
      unit: { code: "A-102" },
      tenant: { full_name: "Trần Minh Anh" },
    },
    items: [
      { type: "rent", description: "Tiền thuê tháng 11/2024", amount: 7000000 },
      {
        type: "electricity",
        description: "Tiền điện (120 kWh)",
        amount: 420000,
      },
      { type: "water", description: "Tiền nước (15m³)", amount: 375000 },
    ],
  },
  {
    id: "iv2",
    cycle_month: "2024-10-01",
    status: "paid",
    total_amount: 7650000,
    issued_at: "2024-09-25T08:00:00Z",
    due_at: "2024-10-05T23:59:59Z",
    paid_at: "2024-10-03T14:57:01Z",
    contract: {
      id: "ct1",
      unit: { code: "A-102" },
      tenant: { full_name: "Trần Minh Anh" },
    },
    items: [
      { type: "rent", description: "Tiền thuê tháng 10/2024", amount: 7000000 },
      {
        type: "electricity",
        description: "Tiền điện (100 kWh)",
        amount: 350000,
      },
      { type: "water", description: "Tiền nước (12m³)", amount: 300000 },
    ],
  },
];
