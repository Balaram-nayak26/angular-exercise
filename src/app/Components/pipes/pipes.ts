import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RelativeTimePipe } from '../../pipes/relative-time-pipe';

@Component({
  selector: 'app-pipes',
  imports: [RelativeTimePipe, FormsModule],
  templateUrl: './pipes.html',
  styleUrl: './pipes.css'
})
export class Pipes {

  date : string = '';
  submittedDate: string = '';
  showResult(){
    this.submittedDate = this.date ;
  }

  resetResult(){
    this.date = '';
    this.submittedDate = '';
  }

}
