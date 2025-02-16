import moment from 'moment';

export class DatetimeHelper {
  static DATE_FORMAT = 'DD/MM/yyyy';

  static dateToDateStr(date: Date) {
    if (!date) {
      return null;
    }
    const userTz = date.getTimezoneOffset() * 60000;
    const dateWithoutTz = new Date(date.getTime() - userTz);
    return moment(dateWithoutTz).format(this.DATE_FORMAT);
  }

  static dateStrToDate(date: string) {
    if (!date) {
      return null;
    }
    return moment(date, this.DATE_FORMAT).toDate();
  }
}
