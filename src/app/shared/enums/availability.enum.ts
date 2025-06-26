export enum AvailabilityEnum {
  OneMember = '1-member Company',
  Company = 'Company',
  Freelancer = 'Freelancer',
  InHouse = 'In house',
  Team = 'Team',
}

export const ProductAvailability = [
  {
    value: 1,
    label: AvailabilityEnum.InHouse,
  },
  {
    value: 3,
    label: AvailabilityEnum.Freelancer,
  },
  {
    value: 5,
    label: AvailabilityEnum.Company,
  },
  {
    value: 6,
    label: AvailabilityEnum.Team,
  },
  {
    value: 7,
    label: AvailabilityEnum.OneMember,
  },
];
