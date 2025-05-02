export interface ActivityMessageModel {
  content: string;
  parentId: string;
  dealId: string;
  createdBy: string;
  timeStamp: string;
  id: string;
  children: ActivityMessageModel[];
  time: number;
}

export class ActivityMessageHelper {}
