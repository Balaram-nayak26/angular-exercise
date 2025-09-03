import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'relativeTime'
})
export class RelativeTimePipe implements PipeTransform {

  transform(value: string | Date): string {
    if(!value) return '';

    //handling incorrect values
    const verifyEnteredDate = new Date(value);
    if(isNaN(verifyEnteredDate.getTime())){
      return `${value} is not a valid date, please enter a correct date`
    }

    const date = new Date(value);
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();

    const seconds = Math.round(diffMs / 1000);
    const minutes = Math.round(diffMs/ (1000 * 60));
    const hours = Math.round(diffMs/ (1000 * 60 * 60));
    const days = Math.round(diffMs/ (1000 * 60 * 60 * 24));

    //past dates
    if (diffMs < 0){
      if (Math.abs(seconds) < 60){
        return 'just now';
      } else if (Math.abs(minutes) < 60){
        return `${Math.abs(minutes)} minute${Math.abs(minutes) !== 1 ? 's' : ''} ago`;
      } else if (Math.abs(hours) < 24){
        return `${Math.abs(hours)} hour${Math.abs(hours) !== 1 ? 's' : ''} ago`;
      }else{
        return `${Math.abs(days)} day${Math.abs(days) !== 1 ? 's' : ''} ago`;
      }
    }

    //future dates
    else {
      if(seconds < 60){
        return 'just now';
      } else if (minutes < 60){
        return `in ${minutes} minute${minutes !==1 ? 's' : ''}`;
      }else if (hours < 24){
        return `in ${hours} hour${hours !==1 ? 's' : ''}`;
      } else { 
        return `in ${days} day${days !== 1 ? 's' : ''}`;
      }
    }
  }
}
