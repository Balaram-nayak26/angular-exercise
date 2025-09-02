import { Routes } from '@angular/router';
import {Home} from './Components/home/home';
import {Pipes} from './Components/pipes/pipes';
import {Directives} from './Components/directives/directives';
import {SlideShow} from './Components/slide-show/slide-show';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'pipes', component: Pipes},
    {path: 'directives', component: Directives},
    {path: 'slide-show', component: SlideShow},
];
