package com.example.expense_tracker.repository;



import com.example.expense_tracker.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByCategory(String category);
    @Query("SELECT SUM(e.amount) FROM Expense e")
    Double getTotalExpenses();
    @Query("""
       SELECT SUM(e.amount)
       FROM Expense e
       WHERE YEAR(e.date) = :year
       AND MONTH(e.date) = :month
       """)
    Double getMonthlyTotal(@Param("year")int year, @Param("month")int month);
}
