import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaProductosComponent } from './pages/lista-productos/lista-productos.component';
import { CarroComponent } from './pages/carro/carro.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  { path: '', component: ListaProductosComponent },
  { path: 'carro', component: CarroComponent },
  { path: 'home', component: HomeComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
