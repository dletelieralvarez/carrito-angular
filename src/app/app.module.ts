import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListaProductosComponent } from './pages/lista-productos/lista-productos.component';
import { CarroComponent } from './pages/carro/carro.component';
import { ProductosEncarritoComponent } from './components/productos-encarrito/productos-encarrito.component';
//import { CarroServicesComponent } from './services/carro-services/carro-services.component';
//import { ProductosServicesComponent } from './services/productos-services/productos-services.component';
import { HomeComponent } from './pages/home/home.component';
import { IPublicClientApplication, PublicClientApplication, InteractionType } from '@azure/msal-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './auth.interceptor';
import { environment } from './environments/environment.dev';
import { MSALInstanceFactory } from './factories/msal-instance.factory';
import { FailedComponent } from './failed/failed.component';

import {
  MsalModule,
  MsalService,
  MsalRedirectComponent,
  MSAL_INSTANCE,
  MSAL_GUARD_CONFIG,
  MsalGuardConfiguration
} from '@azure/msal-angular';


export function MSALFactory(): IPublicClientApplication {
return new PublicClientApplication({
  auth: {
    clientId:'02cdae32-1398-4ced-8b07-e99c770fce12', 
    redirectUri:'http://localhost:4200'
  },
    cache: {
      cacheLocation: 'localStorage'
    }

});
}

export function MSALGuardConfigFactory(): MsalGuardConfiguration {
  return {
    interactionType: InteractionType.Popup,
    authRequest: {
      scopes: ['user.read'] 
    }
  };
}

@NgModule({
  declarations: [
    AppComponent,
    ListaProductosComponent,
    CarroComponent,
    ProductosEncarritoComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MsalModule, 
    HttpClientModule
  ],
  providers: [
    { provide: MSAL_INSTANCE, useFactory: MSALFactory },
    { provide: MSAL_GUARD_CONFIG, useFactory: MSALGuardConfigFactory },
    MsalService, 
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
