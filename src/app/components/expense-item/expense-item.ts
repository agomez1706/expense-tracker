import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Expense } from '../../models/expense';

@Component({
  selector: 'app-expense-item',
  imports: [CurrencyPipe],
  templateUrl: './expense-item.html'
})
export class ExpenseItemComponent {
  @Input() expense!: Expense;
  @Output() deleteExpense = new EventEmitter<string>();

  router = inject(Router);

  get isHighExpense(): boolean {
    return this.expense.amount >= 500;
  }

  // Color per category
  categoryColors: Record<string, string> = {
    Work: '#0d6efd',
    Personal: '#6f42c1',
    Grocery: '#198754',
    Utilities: '#fd7e14',
    Shopping: '#e83e8c',
    Travel: '#0dcaf0',
    Food: '#ffc107'
  };

  get categoryColor(): string {
    return this.categoryColors[this.expense.category] ?? '#6c757d';
  }

  onDelete(): void {
    this.deleteExpense.emit(this.expense.id);
  }

  onEdit(): void {
    this.router.navigate(['/edit', this.expense.id]);
  }
}