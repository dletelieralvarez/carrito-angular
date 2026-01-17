import { Component } from '@angular/core';
import { ProductosServicesService } from 'src/app/services/productos-services.service'; 
import { CarroServicesService } from 'src/app/services/carro-services.service';
import { Productos } from 'src/app/models/productos';

@Component({
  selector: 'app-lista-productos',
  templateUrl: './lista-productos.component.html',
  styleUrls: ['./lista-productos.component.css']
})
export class ListaProductosComponent {

  products: Productos[];

  constructor(
    private productosService: ProductosServicesService,
    private cartService: CarroServicesService
  ) {
    this.products = this.productosService.getProductos();
  }

  add(product: Productos): void {
    this.cartService.addToCart(product);
  }
}
