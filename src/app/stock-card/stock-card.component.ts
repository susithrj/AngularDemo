import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Stock } from '../models/stock.model';

@Component({
  selector: 'app-stock-card',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './stock-card.component.html',
  styleUrl: './stock-card.component.scss'
})
export class StockCardComponent {
  /** Stock data passed from parent (StockListComponent). */
  @Input({ required: true }) stock!: Stock;
}
