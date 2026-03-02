import {APP_INITIALIZER, NgModule, provideBrowserGlobalErrorListeners} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProductsComponent } from './ui/products/products.component';
import { CustomersComponent } from './ui/customers/customers.component';
import {HttpClientModule} from '@angular/common/http';
import {KeycloakAngularModule, KeycloakService} from 'keycloak-angular';
import { OrdersComponent } from './ui/orders/orders.component';
import { OrderDetails } from './ui/order-details/order-details';

function initializeKeycloak(keycloak: KeycloakService){
  return () =>
    keycloak.init({
      config: {
        url: 'http://localhost:8080',
        realm: 'bdcc-realm',
        clientId: 'ecom-client-ang'
      },
      initOptions: {
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri:
          window.location.origin + '/assets/silent-check-sso.html'
      }
    });
}

@NgModule({
  declarations: [
    App,
    ProductsComponent,
    CustomersComponent,
    OrdersComponent,
    OrderDetails
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    KeycloakAngularModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {provide: APP_INITIALIZER, useFactory : initializeKeycloak, multi : true, deps : [KeycloakService]}
  ],
  bootstrap: [App]
})
export class AppModule { }
