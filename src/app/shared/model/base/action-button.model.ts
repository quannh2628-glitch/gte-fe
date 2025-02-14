export interface ActionButtonModel {
  icon: string;
  class: string;
  label: string;
  command: any;
}

export const ActBtnSave: ActionButtonModel = {
  icon: 'pi-check',
  label: 'Save',
  class: '',
  command: () => {},
};

export const ActBtnCancel: ActionButtonModel = {
  icon: 'pi-times',
  label: 'Close',
  class: 'p-button-outlined',
  command: () => {},
};
