import { Component, signal } from '@angular/core';
import { IProduct } from '../../models/Prouct.model';
import { products } from '../../models/Product.data';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {


  productList = signal<IProduct[]>(products)
  
}
