import { Component } from '@angular/core';
import { ProductCardComponent } from '../home/components/product-card/product-card.component';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shop',
  imports: [ProductCardComponent,TranslatePipe,RouterLink],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent {

}
