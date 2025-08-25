export interface QuickClientStaffModel {
  staffId: string;
  staffName: string;
}
export interface QuickSearchClientModel {
  id: 'string';
  code: 'string';
  clientName: 'string';
  shortName: 'string';
  phoneNumber: 'string';
  email: 'string';
  sale: QuickClientStaffModel;
  am: QuickClientStaffModel;
  pm: QuickClientStaffModel;
  currencyId: string;
  entityId: string;
}
