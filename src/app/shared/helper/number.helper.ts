export class NumberHelper {
  static textToNumber(value: string) {
      if (!value) return 0;
      const numberValue = Number(value.replace(/,/g, ''));
      return isNaN(numberValue) ? 0 : numberValue;
  }
}
