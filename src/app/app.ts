import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductGridComponent } from './product-grid/product-grid';
import { OrderGridComponent } from './order-grid/order-grid';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductGridComponent, OrderGridComponent],
  templateUrl: './app.html',
 
})
export class App {
  currentOrder: Array<{ product: string; quantity: number }> = [];

  onShowOrder(order: Array<{ product: string; quantity: number }>) {
    this.currentOrder = order;
  }
}
