import { Routes } from '@angular/router';
import { Lista } from './lista/lista';
import { Sobre } from './sobre/sobre';

export const routes: Routes = [
  { path: '', component: Lista },
  { path: 'sobre', component: Sobre },
];