import { OptionModel } from '@model/base/option.model';
import moment from 'moment';
import { findWindows } from 'windows-iana';
import { LEFT_PARENTHESIS } from '../constant/constant';

export class DatetimeHelper {
  static DATE_FORMAT = 'MMM DD, YYYY';
  static PRIME_DATE_FORMAT = 'M dd, yy';
  static ANG_DATE_FORMAT = 'MMM dd, YYYY';
  static P_MONTH_FORMAT = 'M - yy';
  static P_DATE_FORMAT = 'M dd, yy';
  static P_DATE_TIME_FORMAT = 'M dd, yy hh:mm';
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

  static monthToMonthStr(date: Date | null) {
    if (!date) {
      return null;
    }
    return moment(date).format('MM/YYYY');
  }
  static dateToDateStr(date: Date | null, format: string = this.DATE_FORMAT, toUTC = false) {
    if (!date) {
      return null;
    }
    if (!toUTC) {
      return moment(date).format(format);
    }
    const userTz = date.getTimezoneOffset() * 60000;
    const dateWithoutTz = new Date(date.getTime() + userTz);
    return moment(dateWithoutTz).format(format);
  }

  static datetimeToStr(date: Date, format: string = this.DATETIME_FORMAT, toUTC = false) {
    if (!date) {
      return null;
    }
    if (!toUTC) {
      return moment(date).format(format);
    }
    const userTz = date.getTimezoneOffset() * 60000;
    const dateWithoutTz = new Date(date.getTime() + userTz);
    return moment(dateWithoutTz).format(format);
  }

  static toUTCDate(date: Date) {
    const userTz = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() + userTz);
  }

  static addMinutes(date: Date, minutes: number) {
    return moment(date).add(minutes, 'minutes');
  }

  static addMilliseconds(date: Date, milliseconds: number) {
    return moment(date).add(milliseconds, 'milliseconds');
  }

  static addMonths(date: Date, months: number) {
    return moment(date).add(months, 'months').toDate();
  }

  static dateStrToDate(date: string | null | undefined) {
    if (!date) {
      return null;
    }
    return moment(date, this.DATE_FORMAT).toDate();
  }

  static datetimeStrToDate(date: string | null | undefined) {
    if (!date) {
      return null;
    }
    return moment(date, this.DATETIME_FORMAT).toDate();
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

  static firstOfDay(date: Date) {
    return moment(date).startOf('day').toDate();
  }

  static currentWindowTz() {
    const clientTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const win = findWindows(clientTz);
    if (win && win.length !== 0) {
      return win[0];
    }
    return null;
  }
}
