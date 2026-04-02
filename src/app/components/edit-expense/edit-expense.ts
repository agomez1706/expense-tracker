import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseCategory } from '../../models/expense';

@Component({
  selector: 'app-edit-expense',
  imports: [FormsModule],
  templateUrl: './edit-expense.html'
})
export class EditExpenseComponent implements OnInit {
  svc = inject(ExpenseService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  id = signal('');
  title = signal('');
  amount = signal<number>(0);
  category = signal<ExpenseCategory>('Food');
  submitted = signal(false);
  notFound = signal(false);

  get titleVal() { return this.title(); }
  set titleVal(v: string) { this.title.set(v); }

  get amountVal() { return this.amount(); }
  set amountVal(v: number) { this.amount.set(v); }

  get categoryVal() { return this.category(); }
  set categoryVal(v: ExpenseCategory) { this.category.set(v); }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.id.set(id);
    const expense = this.svc.getExpenseById(id);
    if (!expense) { this.notFound.set(true); return; }
    this.title.set(expense.title);
    this.amount.set(expense.amount);
    this.category.set(expense.category);
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (!this.title() || this.amount() <= 0) return;
    this.svc.editExpense({
      id: this.id(),
      title: this.title(),
      amount: this.amount(),
      category: this.category()
    });
    this.router.navigate(['/expenses']);
  }
}