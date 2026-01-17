import { Injectable } from '@angular/core';
import { Productos } from '../models/productos';

@Injectable({
  providedIn: 'root'
})
export class ProductosServicesService {

  constructor() { }

  private productos: Productos[] = [{
    id: 1,
    nombre: '',
    descripcion: 'Camisa de algodón de alta calidad',
    precio: 1.600,
    categoria: 'Abarrotes',
    imagenUrl: 'assets/images/aba1.jpg'
  },
  {
    id: 2,
    nombre: 'Aceite',
    descripcion: 'Aceite Serrano 1lt',
    precio: 2.190,
    categoria: 'Abarrotes',
    imagenUrl: 'assets/images/aba2.jpg' 
  } ,
  {
    id: 3,
    nombre: 'Atún',
    descripcion: 'Atún Desmenuzado Serrano',
    precio: 1.000,
    categoria: 'Abarrotes',
    imagenUrl: 'assets/images/aba3.jpg' 
  }];

  getProductos(): Productos[] {
    return this.productos;
  }
}
