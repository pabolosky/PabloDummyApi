import { Component, Input } from '@angular/core';
import { Products } from '../../models/products.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html'
})
export class ProductCardComponent {

  @Input() product!: Products;

}
