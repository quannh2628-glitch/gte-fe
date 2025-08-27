import { ButtonType } from '@enum/button.type';

export interface ActionButtonModel {
  icon: string;
  class: string;
  label: string;
  type: ButtonType;
  command: any;
  placeHolder?: string;
}

export const ActBtnSave: ActionButtonModel = {
  icon: '',
  label: 'Save',
  class: 'p-button-info',
  type: ButtonType.Primary,
  command: () => {},
};

export const ActBtnEmail: ActionButtonModel = {
  icon: 'send-01',
  label: 'Send',
  class: 'p-button-info',
  type: ButtonType.Primary,
  command: () => {},
};

export const ActBtnCancel: ActionButtonModel = {
  icon: '',
  label: 'Close',
  class: 'p-button-info p-button-outlined',
  type: ButtonType.Secondary,
  command: () => {},
};

export const ActBtnDelete: ActionButtonModel = {
  icon: '',
  label: 'Delete',
  class: 'p-button-info p-button-outlined',
  type: ButtonType.Danger,
  command: () => {},
};

export const ActBtnApprove: ActionButtonModel = {
  icon: '',
  label: 'Approve',
  class: 'p-button-info p-button-outlined',
  type: ButtonType.Danger,
  command: () => {},
};

export const ActBtnCreateLeadQuote: ActionButtonModel = {
  icon: '',
  label: 'Create Lead Quote',
  class: 'p-button-info',
  type: ButtonType.Primary,
  command: () => {},
};

export const ActBtnLock: ActionButtonModel = {
  icon: 'lock-01',
  label: 'Lock',
  class: 'p-button-info',
  type: ButtonType.Primary,
  command: () => {},
};
