import { Component, OnInit, Inject, OnDestroy } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {
  MsalService,
  MsalModule,
  MsalBroadcastService,
  MSAL_GUARD_CONFIG,
  MsalGuardConfiguration,
} from '@azure/msal-angular';
import {
  AuthenticationResult,
  InteractionStatus,
  PopupRequest,
  RedirectRequest,
  EventMessage,
  EventType,
} from '@azure/msal-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'] 

})
export class AppComponent implements OnInit {

  private loginEnProceso = false;

  constructor(@Inject(MSAL_GUARD_CONFIG) private msalGuardConfig: MsalGuardConfiguration,
  public msal: MsalService) {}

  async ngOnInit() {
    await this.msal.instance.initialize();

    // Si ya hay sesión previa, deja una cuenta activa
    const accounts = this.msal.instance.getAllAccounts();
    if (!this.msal.instance.getActiveAccount() && accounts.length > 0) {
      this.msal.instance.setActiveAccount(accounts[0]);
    }
  }

  iniciarSesion() {
    if (this.msalGuardConfig.authRequest) {
      this.msal
        .loginPopup({ ...this.msalGuardConfig.authRequest } as PopupRequest)
        .subscribe((response: AuthenticationResult) => {
          this.msal.instance.setActiveAccount(response.account);
  
          // Obtener y guardar el token de acceso
          this.msal.acquireTokenSilent({ scopes: ['User.Read'] }).subscribe({
            next: (tokenResponse) => {
              localStorage.setItem('jwt', tokenResponse.idToken); // Guarda el token en el localStorage
              console.log('ID token guardado en localStorage:', tokenResponse.idToken);
            },
            error: (error) => {
              console.error('Error obteniendo el token de acceso:', error);
            },
          });
        });
    } else {
      this.msal
        .loginPopup()
        .subscribe((response: AuthenticationResult) => {
          this.msal.instance.setActiveAccount(response.account);
  
          // Obtener y guardar el token de acceso
          this.msal.acquireTokenSilent({ scopes: ['User.Read'] }).subscribe({
            next: (tokenResponse) => {
              localStorage.setItem('jwt', tokenResponse.accessToken);
              console.log('ID token guardado en localStorage:', tokenResponse.accessToken);
            },
            error: (error) => {
              console.error('Error obteniendo el token de acceso:', error);
            },
          });
        });
    }
  }

  cerrarSesion() {
    localStorage.removeItem('jwt');
    this.msal.logoutPopup(); 
  }

  usuarioEstaConectado(): boolean {
    return this.msal.instance.getAllAccounts().length > 0;
  }

  getNombreUsuario(): string {
    const acc = this.msal.instance.getActiveAccount();
    return acc?.name || acc?.username || '';
  }
}
