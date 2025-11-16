import type {
  ILandlordRef,
  IPropertyRef,
  ITenantRef,
} from "@/store/types/common";

export interface IContractUnit {
  id: string;
  code: string;
  property: IPropertyRef;
}

export interface IContract {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  status: string;
  deposit_amount: number;
  monthly_rent: number;
  created_at: string;
  unit: IContractUnit;
  landlord: ILandlordRef;
  tenant: ITenantRef;
}
