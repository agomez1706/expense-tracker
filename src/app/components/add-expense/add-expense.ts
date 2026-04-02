import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseCategory } from '../../models/expense';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html'
})
export class AddExpenseComponent {
  svc = inject(ExpenseService);
  router = inject(Router);

  title = signal('');
  amount = signal<number | null>(null);
  category = signal<ExpenseCategory>('Food');

  submitted = signal(false);

  get titleVal() { return this.title(); }
  set titleVal(v: string) { this.title.set(v); }

  get amountVal() { return this.amount(); }
  set amountVal(v: number | null) { this.amount.set(v); }

  get categoryVal() { return this.category(); }
  set categoryVal(v: ExpenseCategory) { this.category.set(v); }

  onSubmit(): void {
    this.submitted.set(true);
    if (!this.title() || !this.amount() || this.amount()! <= 0) return;

    this.svc.addExpense({
      title: this.title(),
      amount: this.amount()!,
      category: this.category()
    });
    this.router.navigate(['/expenses']);
  }
}