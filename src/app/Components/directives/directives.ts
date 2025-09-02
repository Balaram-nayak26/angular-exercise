import { Component } from '@angular/core';
import { DraggableDirective } from '../../Directives/Draggable.directive';
import { DroppableDirective } from '../../Directives/Droppable.directive';

@Component({
  selector: 'app-directives',
  imports: [DraggableDirective, DroppableDirective],
  standalone: true,
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {}
