import { Component } from '@angular/core';
import { BackendService } from 'src/app/services/backend.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  responseBackend: any;

  constructor(private backend: BackendService) {}

  llamarMensaje() {
    this.backend.obtenerMensaje().subscribe({
      next: (res) => this.responseBackend = res,
      error: (err) => console.log('Error mensaje:', err)
    });
  }

  // llamarPerfil() {
  //   this.backend.obtenerPerfil().subscribe({
  //     next: (res) => this.respuesta = res,
  //     error: (err) => console.log('Error perfil:', err)
  //   });
  // }
}
