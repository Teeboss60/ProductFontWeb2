import { Component, OnInit } from '@angular/core';
import { Product, ProductService } from '../service/product.service';

@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html'
})
export class ProductTableComponent implements OnInit {
  products: Product[] = [];
  newProduct: Product = { barcode: '', name: '', price: 0 };
  message: string = "";

  constructor(private service: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.service.getAll().subscribe(res => this.products = res);
  }

  checkBarcode() {
    this.service.checkBarcode(this.newProduct.barcode).subscribe({
      next: (res) => {
        this.message = "Barcode ซ้ำ!";
      },
      error: () => {
        this.message = "✔ Barcode ใช้ได้";
      }
    });
  }

  add() {
    this.service.add(this.newProduct).subscribe({
      next: (res) => {
        this.products.push(res);
        this.newProduct = { barcode: '', name: '', price: 0 };
        this.message = "เพิ่มสินค้าเรียบร้อย!";
      },
      error: (err) => {
        this.message = err.error;
      }
    });
  }
}
