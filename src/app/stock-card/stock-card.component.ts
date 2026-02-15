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
  /**
   * Step 5: Parent → Child communication.
   * @Input marks this property as received from the parent template via [stock]="...".
   * The parent (StockListComponent) owns the data and passes one Stock per card.
   */
  @Input({ required: true }) stock!: Stock;
}
