import { OptionModel } from '@model/base/option.model';
import moment from 'moment';
import { LEFT_PARENTHESIS } from '../constant/constant';

export class DatetimeHelper {
  static DATE_FORMAT = 'MMM DD, YYYY';
  static PRIME_DATE_FORMAT = 'M dd, yy';
  static P_DATE_FORMAT = 'M dd, yy';
  static DATETIME_FORMAT = 'MMM DD, YYYY HH:mm';
  static DATE_FILE_FORMAT = 'DD_MM_YYYY';
  static MONTH_IN_YEAR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  static FULL_MONTH_IN_YEAR = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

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

  static strGMTToTime(timeStamp: string) {
    if (!timeStamp) {
      return -1;
    }
    const arr = timeStamp.split(LEFT_PARENTHESIS);
    if (arr.length < 2) {
      return -1;
    }
    const date = moment(arr[0], this.DATETIME_FORMAT).toDate();
    return date.getTime();
  }
}
