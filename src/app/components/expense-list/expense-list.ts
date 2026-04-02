import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseItemComponent } from '../expense-item/expense-item';
import { Expense } from '../../models/expense';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseItemComponent],
  templateUrl: './expense-list.html'
})
export class ExpenseListComponent {
  svc = inject(ExpenseService);

  onDelete(id: string): void {
    this.svc.deleteExpense(id);
  }
}