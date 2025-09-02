import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDraggable]',
  standalone: true,
})
export class DraggableDirective {

  constructor(private el: ElementRef) { 
    //enabling dragging
    this.el.nativeElement.setAttribute('draggable', true)
  }

  //when dragging starts save the elememt id
  @HostListener('dragstart', ['$event'])
  onDragStart(event: DragEvent){
    event.dataTransfer?.setData('text/plain', this.el.nativeElement.id);
  }
}
