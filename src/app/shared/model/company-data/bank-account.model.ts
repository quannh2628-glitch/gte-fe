export interface BankAccountModel {
  id: string;
  entityId: string;
  beneficiaryName: string;
  accountNumber: string;
  currencyId: string;
  bankName: string;
  bankAddress: string;
  swiftCode: string;
  isDefault: boolean;
  note: string;
}
