export interface BillingRecord {
  ID: number | null;
  locationBillHmy: number | null;
  ExpenseAmount: number;
  CycleEnd: string;
  CycleStart: string;
  ChargeTypeID: number;
  AmountLogs: string | null;
  PostMonth: string;
  Denominator: number;
  TenantID: number;
  Numerator: number;
  leasechargeID: number;
  Amount: number;
  [key: string]: unknown;
}

export interface ColumnDef {
  key: string;
  label: string;
  format?: (value: unknown) => string;
}
