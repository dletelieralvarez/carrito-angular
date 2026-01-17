import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Productos } from '../models/productos';
import { CarroItem } from '../models/carro-item';

@Injectable({
  providedIn: 'root'
})
export class CarroServicesService {

  constructor() { }

  private items: CarroItem[] = [];
  private items$ = new BehaviorSubject<CarroItem[]>([]);

  carroOItem$ = this.items$.asObservable();

  addToCart(producto : Productos): void {
    const found = this.items.find(item => item.producto.id === producto.id);
    if (found) found.cantidad++; 
    else this.items.push({producto, cantidad: 1});

    this.items$.next([...this.items]);
  }

  removeFromCart(producto: Productos): void {
    this.items = this.items.filter(i => i.producto.id !== producto.id);
    this.items$.next([...this.items]);
  }

  updateQuantity(producto: Productos, cantidad: number): void {
    const item = this.items.find(i => i.producto.id === producto.id);
    if(!item) return;

    item.cantidad = cantidad;
    if(item.cantidad <= 0) this.removeFromCart(producto);
    else this.items$.next([...this.items]);
  }

  clear(): void {
    this.items = [];
    this.items$.next([...this.items]);
  }

  getTotal(): number {
    return this.items.reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
  }

}
