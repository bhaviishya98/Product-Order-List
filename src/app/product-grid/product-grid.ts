import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-grid.html',
  // styleUrls: ['./product-grid.css'],
})
export class ProductGridComponent {
  @Output() showOrderEvent = new EventEmitter<
    Array<{ product: string; quantity: number }>
  >();

  products = ['Pencil', 'Eraser', 'Pens', 'Marker', 'Highlighter'];

  rows: Array<{ product: string; quantity: number | null }> = [
    { product: '', quantity: null },
  ];

  addRow(index: number) {
    const cur = this.rows[index];
    if (!cur.product || cur.quantity === null) {
      alert('Please choose both product and quantity.');
      return;
    }
    if (this.rows.length < 8 && index === this.rows.length - 1) {
      this.rows.push({ product: '', quantity: null });
    } else {
      alert('You can add a maximum of 8 products.');
    }
  }

  removeRow(index: number) {
    if (this.rows.length === 1) {
      this.rows[0] = { product: '', quantity: null };
    } else {
      this.rows.splice(index, 1);
    
    }

    const filled = this.rows.filter(
      (r) => r.product && r.quantity !== null
    ) as Array<{ product: string; quantity: number }>;
    this.showOrderEvent.emit(filled);
  }

  showOrder() {
    const filled = this.rows.filter(
      (r) => r.product && r.quantity !== null
    ) as Array<{ product: string; quantity: number }>;
    if (!filled.length) {
      alert('Please add at least one product.');
      return;
    }
    this.showOrderEvent.emit(filled);
  }
}
