import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { StockCardComponent } from '../stock-card/stock-card.component';
import { Stock } from '../models/stock.model';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [NgFor, StockCardComponent],
  templateUrl: './stock-list.component.html',
  styleUrl: './stock-list.component.scss'
})
export class StockListComponent {
  /** Mock list of stocks (will be replaced by StockService in Phase 3). */
  readonly stocks: Stock[] = [
    { id: 1, symbol: 'AAPL', name: 'Apple Inc.', price: 189.84, change: 1.24 },
    { id: 2, symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.8, change: -0.56 },
    { id: 3, symbol: 'MSFT', name: 'Microsoft Corporation', price: 378.91, change: 0.89 },
    { id: 4, symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.25, change: -0.12 },
    { id: 5, symbol: 'NVDA', name: 'NVIDIA Corporation', price: 495.22, change: 2.15 }
  ];

  /** Step 5: trackBy helps *ngFor track items by id for better performance. */
  readonly trackByStockId = (_index: number, stock: Stock): number => stock.id;
}
