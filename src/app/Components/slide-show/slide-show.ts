import { Component, OnDestroy, OnInit, ChangeDetectorRef } from '@angular/core';
import { interval, Subscription, Subject, takeUntil} from 'rxjs';


@Component({
  selector: 'app-slide-show',
  imports: [],
  templateUrl: './slide-show.html',
  styleUrl: './slide-show.css'
})
export class SlideShow implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();
  private pause$ = new Subject<void>();

  constructor(private cdr: ChangeDetectorRef){}

  currentIndex = 0; 
  images :string[] = [
    'assets/images/image1.jpg',
    'assets/images/image2.jpg',
    'assets/images/image3.jpg',
    'assets/images/image4.jpg',
    'assets/images/image5.jpg'
  ];
   ngOnInit(): void {
    console.log("initialized");
    this.startSlideShow();
  }
  startSlideShow(){
    this.pauseSlideShow();
    interval(2000).pipe(
      takeUntil(this.pause$),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.currentIndex = (this.currentIndex+1)%
      this.images.length;
      this.cdr.detectChanges();
      console.log('slide changed ', this.currentIndex);
    });
  }

  pauseSlideShow(){
    this.pause$.next();
  }
  resumeSlideShow(){
    this.startSlideShow();
  }
  ngOnDestroy(){
    this.destroy$.next();
    this.destroy$.complete();
    this.pause$.complete();
  }


// code without using takeUntill

  // constructor(private cdr: ChangeDetectorRef){}

  // images :string[] = [
  //   'assets/images/image1.jpg',
  //   'assets/images/image2.jpg',
  //   'assets/images/image3.jpg',
  //   'assets/images/image4.jpg',
  //   'assets/images/image5.jpg'
  // ];

  // currentIndex = 0;
  // slideShowSub?: Subscription;

  // ngOnInit(): void {
  //   console.log("initialized");
  //   this.startSlideShow();
  // }

  // ngOnDestroy(){
  //   this.pauseSlideShow();
  // }

  // startSlideShow(){
  //   this.pauseSlideShow();
  //   this.slideShowSub = interval(2000).subscribe(()=> {
  //     this.currentIndex = (this.currentIndex + 1)% this.images.length;
  //     this.cdr.detectChanges();
  //     console.log('slideChanged', this.currentIndex);
  //   });
  // }

  // pauseSlideShow(){
  //   if (this.slideShowSub){
  //     this.slideShowSub.unsubscribe();
  //     this.slideShowSub = undefined ;
  //   }
  // }

  // resumeSlideShow(){
  //   if(!this.slideShowSub){
  //     this.startSlideShow();
  //   }
  // }
}
