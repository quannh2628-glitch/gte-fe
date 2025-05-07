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
}
