export interface ActionButtonModel {
  icon: string;
  class: string;
  label: string;
  command: any;
}

export const ActBtnSave: ActionButtonModel = {
  icon: 'pi-check',
  label: 'Save',
  class: 'p-button-info',
  command: () => {},
};

export const ActBtnCancel: ActionButtonModel = {
  icon: 'pi-times',
  label: 'Close',
  class: 'p-button-info p-button-outlined',
  command: () => {},
};
