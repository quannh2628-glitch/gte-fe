export interface PagingModel {
  pageIndex: number;
  pageSize: number;
  total: number;
}

export const DefaultPaging: PagingModel = {
  pageIndex: 1,
  pageSize: 10,
  total: 0,
};
