package com.happypets.entity;

import com.happypets.entity.enums.RoomStatus;
import com.happypets.entity.enums.RoomType;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "rooms")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "room_id")
    private Long roomId;

    @Column(name = "room_number", nullable = false, unique = true, length = 20)
    private String roomNumber;

    @Enumerated(EnumType.STRING)
    @Column(name = "room_type", nullable = false, columnDefinition = "ENUM('AC_SUITE', 'STANDARD_KENNEL', 'DAYCARE_ZONE')")
    private RoomType roomType;

    @Column(name = "rate_per_day", nullable = false, precision = 10, scale = 2)
    private BigDecimal ratePerDay;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, columnDefinition = "ENUM('AVAILABLE', 'OCCUPIED', 'MAINTENANCE')")
    @Builder.Default
    private RoomStatus status = RoomStatus.AVAILABLE;
}