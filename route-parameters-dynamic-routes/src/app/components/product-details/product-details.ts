import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { products } from '../../models/Product.data';
import { IProduct } from '../../models/Prouct.model';

@Component({
  imports: [RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {


  product = signal<IProduct | undefined>(undefined);

   constructor(private route : ActivatedRoute){
    // fist get id 
    const id  = Number(this.route.snapshot.paramMap.get('id'));
    // find product by id in the list of products 
    const selectedProduct = products.find(p => p.id === id)
    // set the product to product details
    this.product.set(selectedProduct);
  }
  
}
