package com.example.expense_tracker.controller;

import com.example.expense_tracker.entity.Expense;
import com.example.expense_tracker.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "*")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    // Create expense
    @PostMapping
    public ResponseEntity<Expense> createExpense(
            @Valid @RequestBody Expense expense) {

        Expense savedExpense = expenseService.createExpense(expense);

        return new ResponseEntity<>(savedExpense, HttpStatus.CREATED);
    }

    // Get all expenses
    @GetMapping
    public ResponseEntity<List<Expense>> getAllExpenses() {

        List<Expense> expenses = expenseService.getAllExpenses();

        return ResponseEntity.ok(expenses);
    }

    // Get expense by ID
    @GetMapping("/{id}")
    public ResponseEntity<Expense> getExpenseById(@PathVariable Long id) {

        Expense expense = expenseService.getExpenseById(id);

        return ResponseEntity.ok(expense);
    }

    // Update expense
    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody Expense expense) {

        Expense updatedExpense = expenseService.updateExpense(id, expense);

        return ResponseEntity.ok(updatedExpense);
    }

    // Delete expense
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {

        expenseService.deleteExpense(id);

        return ResponseEntity.noContent().build();
    }

    // Get expenses by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Expense>> getExpensesByCategory(
            @PathVariable String category) {

        List<Expense> expenses =
                expenseService.getExpensesByCategory(category);

        return ResponseEntity.ok(expenses);
    }
    @GetMapping("/total")
    public ResponseEntity<Double> getTotalExpenses() {

        Double total = expenseService.getTotalExpenses();

        return ResponseEntity.ok(total);
    }
    @GetMapping("/monthly-total")
    public ResponseEntity<Double> getMonthlyTotal(
            @RequestParam int year,
            @RequestParam int month) {

        Double total = expenseService.getMonthlyTotal(year, month);

        return ResponseEntity.ok(total);
    }
}
