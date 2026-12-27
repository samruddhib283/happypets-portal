package com.happypets.repository;

import com.happypets.entity.DailyCareLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DailyCareLogRepository extends JpaRepository<DailyCareLog, Long> {
    List<DailyCareLog> findByBookingBookingIdOrderByLogDateDesc(Long bookingId);
}