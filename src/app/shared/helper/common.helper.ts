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
}
