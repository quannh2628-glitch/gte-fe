import { OptionModel } from '@model/base/option.model';
import moment from 'moment';

export class DatetimeHelper {
  static DATE_FORMAT = 'DD/MM/yyyy';
  static DATE_FILE_FORMAT = 'DD_MM_YYYY';

  static dateToDateStr(date: Date, format: string = this.DATE_FORMAT) {
    if (!date) {
      return null;
    }
    const userTz = date.getTimezoneOffset() * 60000;
    const dateWithoutTz = new Date(date.getTime() - userTz);
    return moment(dateWithoutTz).format(format);
  }

  static dateStrToDate(date: string) {
    if (!date) {
      return null;
    }
    return moment(date, this.DATE_FORMAT).toDate();
  }

  static dateInMonthOptions() {
    const arr: OptionModel[] = [];
    for (let i = 1; i <= 31; i++) {
      arr.push({ label: i + '', value: i });
    }
    return arr;
  }
}
