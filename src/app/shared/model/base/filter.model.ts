export interface ParamModel {
  pageNumber: number;
  pageSize: number;
  searchText?: string;
}

export interface FilterModel {
  keyword: string;
  filter: {
    [key: string]: any[];
  };
  sort: SortModel;
}

export interface SortModel {
  field: string;
  direction: 'asc' | 'desc';
}

export interface DropdownFilterModel {
  checked: boolean;
  label: string;
  value: string;
}
