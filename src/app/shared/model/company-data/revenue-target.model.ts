export interface RevenueTargetModel {
  index: number;
  type: number;
  userId: string;
  staffName: string;
  role: string;
  jan: number;
  feb: number;
  mar: number;
  apr: number;
  may: number;
  jun: number;
  jul: number;
  aug: number;
  sep: number;
  oct: number;
  nov: number;
  dec: number;
  total: number;
  locked?: boolean;
}
