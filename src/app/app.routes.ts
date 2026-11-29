//e a lista de rotas da aplicação
import { Routes } from '@angular/router';
import { Lista } from './lista/lista';
import { Sobre } from './sobre/sobre';
// Define as rotas da aplicação
export const routes: Routes = [
  { path: '', component: Lista },
  { path: 'sobre', component: Sobre },
];