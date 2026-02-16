import { Component, OnInit } from '@angular/core';
import { Products } from '../../models/products.model';
import { ProductsService } from '../../services/products';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../../components/product-card/product-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products.html',
})
export class ProductsComponent implements OnInit {
  products: Products[] = [];

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.productsService.getProducts().subscribe(response => {
      this.products = response.products;
    });
  }
}
