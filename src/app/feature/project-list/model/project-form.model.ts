export interface DeadlineFormModel {
  id?: string;
  deadline: Date | null;
  deadlineTimezone: string | null;
  deliveryTime: string | null;
  deliveryTimezone: string | null;
  pmId: string | null;
  clientFacingId: string | null;
}
