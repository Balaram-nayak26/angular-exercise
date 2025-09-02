import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDroppable]',
  standalone: true,
})
export class DroppableDirective {
  constructor(private el: ElementRef) { }
  //allow dropping
  @HostListener('dragover', ['$event'])
  onDragOver(event: DragEvent){
    event.preventDefault();
  }

  @HostListener('drop', ['$event'])
  onDrop(event: DragEvent){
    event.preventDefault();

    //get the dragged element id
    const id = event.dataTransfer?.getData('text/plain');
    const draggedElement = document.getElementById(id!);

    if(draggedElement){
      this.el.nativeElement.appendChild(draggedElement);
    }
  }

}
