import { Component, OnInit } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import { EventMessage, EventType, AuthenticationResult } from '@azure/msal-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  constructor(public msal: MsalService) {}

  async ngOnInit() {
    //Inicializa MSAL
    await this.msal.instance.initialize();

    //Procesa el resultado del redirect (si viene de login)
    this.msal.instance.handleRedirectPromise().then((result) => {
      if (result?.account) {
        this.msal.instance.setActiveAccount(result.account);
      } else {
        // Si ya había sesión guardada, toma la primera
        const accounts = this.msal.instance.getAllAccounts();
        if (accounts.length > 0) {
          this.msal.instance.setActiveAccount(accounts[0]);
        }
      }
    });

    // escucha eventos de login
    this.msal.instance.addEventCallback((event: EventMessage) => {
      if (event.eventType === EventType.LOGIN_SUCCESS && event.payload) {
        const payload = event.payload as AuthenticationResult;
        this.msal.instance.setActiveAccount(payload.account);
      }
    });
  }

  iniciarSesion() {
    this.msal.loginRedirect();
  }

  cerrarSesion() {
    this.msal.logoutRedirect();
  }

  usuarioEstaConectado(): boolean {
    return this.msal.instance.getAllAccounts().length > 0;
  }

  getNombreUsuario(): string {
    const acc = this.msal.instance.getActiveAccount();
    return acc?.name || acc?.username || '';
  }
}
