import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartPageComponent } from './components/cart-page/cart-page.component';
const routes: Routes = [
  {
    path: '',
    redirectTo: 'cart-page',
    pathMatch: 'full'
  },
  {
    path: 'cart-page',
    component: CartPageComponent,
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
