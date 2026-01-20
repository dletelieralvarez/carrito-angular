import { Component, OnInit } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import { DefaultBackendService } from '../default-backend.service';

@Component({
  selector: 'app-pagina-privada',
  templateUrl: './pagina-privada.component.html',
  styleUrls: ['./pagina-privada.component.css']
})
export class PaginaPrivadaComponent implements OnInit {
  responseBackend: any; 

  constructor(private authService: MsalService, private backendService: DefaultBackendService) {
  }

  ngOnInit(): void {
      
  }
 
  obtenerUsuario(): string {

    const activeAccount = this.authService.instance.getActiveAccount();

    if (activeAccount && activeAccount.name) {
      return activeAccount.name;
    }
    return 'error'; 
  }

  llamnarBackend(){
    this.backendService.consumirBackend().subscribe(
     response => {
      this.responseBackend = response;
     }
    );
  }

  mostrarResponseBackend(): string {
    return JSON.stringify(this.responseBackend);
  }

}
