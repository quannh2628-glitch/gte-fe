import { DropdownFilterModel, FilterModel } from '@model/base/filter.model';
import { OptionModel } from '@model/base/option.model';
import { USER } from '@service/local-storage.service';

export class CommonHelper {
  static deepCleanObject(obj: any): any {
    if (Array.isArray(obj)) {
      return obj.map((item) => (typeof item === 'object' && item !== null && !Array.isArray(item) ? this.deepCleanObject(item) : item));
    }

    if (typeof obj === 'object' && obj !== null) {
      const cleaned: any = {};
      for (const [key, value] of Object.entries(obj)) {
        if (value !== null && value !== undefined) {
          cleaned[key] = this.deepCleanObject(value);
        }
      }
      return cleaned;
    }

    return obj;
  }

  static hasPermission(needPer: string[]): boolean {
    const user = localStorage.getItem(USER);
    if (!user) {
      return false;
    }
    const jsonUser = JSON.parse(user);
    if (!jsonUser) {
      return false;
    }
    const permissions = jsonUser.permissions || [];
    return permissions.some((item: any) => needPer.includes(item));
  }

  static generateShortName(fullName: string): string {
    const nameParts = fullName.trim().split(/\s+/);
    if (nameParts.length < 2) {
      if (fullName.length < 5) {
        return fullName;
      }
      return fullName.substring(0, 5);
    }

    const firstNameRaw = nameParts[nameParts.length - 1];
    const lastNameRaw = nameParts[0];
    const firstName = this.removeVietnameseTones(firstNameRaw);
    const lastName = this.removeVietnameseTones(lastNameRaw);
    const lastNamePart = lastName.substring(0, 3).toUpperCase();
    const firstNamePart = firstName.substring(0, 2).toUpperCase();

    return lastNamePart + firstNamePart;
  }

  static removeVietnameseTones(str: string): string {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  }

  static defaultValue(list: OptionModel[]) {
    if (list?.length > 0) {
      return list[0].value;
    }
    return null;
  }

  static dropdownToOptionModels(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  static toDropdownFilterModel(data: any[]): DropdownFilterModel[] {
    if (!data || data.length === 0) {
      return [];
    }
    return data.map((item) => ({
      checked: false,
      label: item.label,
      value: item.value,
    }));
  }

  static trimObject(obj: any): any {
    if (typeof obj === 'string') {
      return obj.trim();
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => this.trimObject(item));
    }

    if (obj !== null && typeof obj === 'object') {
      const trimmed: any = {};
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          trimmed[key] = this.trimObject(obj[key]);
        }
      }
      return trimmed;
    }

    return obj; // number, boolean, null, undefined
  }

  static getCheckedItems(list: DropdownFilterModel[]) {
    if (!list) {
      return [];
    }
    return list.filter((item: any) => item.checked).map((item: any) => item.value);
  }
}
