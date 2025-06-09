export interface ApiResponseModel {
  succeeded: boolean;
  message: string;
  errors: string[];
  data: any;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}
