import { ButtonType } from '@enum/button.type';

export interface ActionButtonModel {
  icon: string;
  class: string;
  label: string;
  type: ButtonType;
  command: any;
}

export const ActBtnSave: ActionButtonModel = {
  icon: 'pi-check',
  label: 'Save',
  class: 'p-button-info',
  type: ButtonType.Primary,
  command: () => {},
};

export const ActBtnCancel: ActionButtonModel = {
  icon: 'pi-times',
  label: 'Close',
  class: 'p-button-info p-button-outlined',
  type: ButtonType.Secondary,
  command: () => {},
};
