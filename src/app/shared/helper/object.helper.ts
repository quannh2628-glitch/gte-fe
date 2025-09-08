export class ObjectHelper {
  static isTrulyEmpty(value: any, ignoreFields: string[] = []): boolean {
    if (value === null || value === undefined || value === '') {
      return true;
    }

    if (Array.isArray(value)) {
      return value.length === 0 || value.every((i) => this.isTrulyEmpty(i, ignoreFields));
    }

    if (typeof value === 'object') {
      const keys = Object.keys(value);
      if (keys.length === 0) return true;
      const checkingKeys = keys.filter((key) => !ignoreFields.includes(key));
      return checkingKeys.every((key) => this.isTrulyEmpty(value[key], ignoreFields));
    }

    return false;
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
}
