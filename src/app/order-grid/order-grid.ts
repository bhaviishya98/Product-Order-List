import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-grid.html',
  // styleUrls: ['./order-grid.css'],
})
export class OrderGridComponent {
  @Input() orderList: Array<{ product: string; quantity: number }> = [];

  speakOrder() {
    if (!this.orderList.length) return;
    const text = this.orderList
      .map((o) => `${o.product}, quantity ${o.quantity}`)
      .join('. ');
    const synth = window.speechSynthesis;
    if (synth) {
      synth.cancel();
      synth.speak(new SpeechSynthesisUtterance(`Your order is: ${text}`));
    }
  }
}
