export class ObjectHelper {
  static isTrulyEmpty(value: any): boolean {
    if (value === null || value === undefined || value === '') {
      return true;
    }

    if (Array.isArray(value)) {
      return value.length === 0 || value.every((i) => this.isTrulyEmpty(i));
    }

    if (typeof value === 'object') {
      const keys = Object.keys(value);
      if (keys.length === 0) return true;

      return keys.every((key) => this.isTrulyEmpty(value[key]));
    }

    return false;
  }
}
