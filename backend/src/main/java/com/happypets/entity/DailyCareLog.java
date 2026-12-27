package com.happypets.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "daily_care_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DailyCareLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "log_id")
    private Long logId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "logged_by", nullable = false)
    private User loggedBy;

    @Column(name = "log_date", nullable = false)
    private LocalDate logDate;

    @Column(name = "morning_meal_done", nullable = false)
    @Builder.Default
    private Boolean morningMealDone = false;

    @Column(name = "evening_meal_done", nullable = false)
    @Builder.Default
    private Boolean eveningMealDone = false;

    @Column(name = "walk_completed", nullable = false)
    @Builder.Default
    private Boolean walkCompleted = false;

    @Column(name = "meds_given", nullable = false)
    @Builder.Default
    private Boolean medsGiven = false;

    @Column(name = "caretaker_notes", columnDefinition = "TEXT")
    private String caretakerNotes;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false, columnDefinition = "TIMESTAMP")
    private LocalDateTime updatedAt;
}