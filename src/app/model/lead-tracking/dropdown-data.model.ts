import { OptionModel } from '@model/base/option.model';

export interface DropdownDataModel {
  companySizes: OptionModel[];
  entities: OptionModel[];
  leadCategories: OptionModel[];
  leadSources: OptionModel[];
  leadStages: OptionModel[];
  leadScores: OptionModel[];
  countries: OptionModel[];
  industries: OptionModel[];
  currencies: OptionModel[];
}
