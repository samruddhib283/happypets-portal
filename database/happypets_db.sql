-- HappyPets Database Schema & Initial Seed Data (MySQL 8.x, InnoDB)
CREATE DATABASE IF NOT EXISTS happypets_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE happypets_db;

-- 1. Users
CREATE TABLE IF NOT EXISTS users (
    user_id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name     VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone         VARCHAR(20),
    role          ENUM('OWNER', 'CARETAKER', 'ADMIN') NOT NULL,
    created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Pets
CREATE TABLE IF NOT EXISTS pets (
    pet_id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    owner_id            BIGINT NOT NULL,
    name                VARCHAR(100) NOT NULL,
    species             VARCHAR(50) NOT NULL,
    breed               VARCHAR(100),
    diet_instructions   TEXT,
    medical_notes       TEXT,
    vaccine_expiry_date DATE NOT NULL,
    CONSTRAINT fk_pets_owner FOREIGN KEY (owner_id) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 3. Rooms
CREATE TABLE IF NOT EXISTS rooms (
    room_id      BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_number  VARCHAR(20) NOT NULL UNIQUE,
    room_type    ENUM('AC_SUITE', 'STANDARD_KENNEL', 'DAYCARE_ZONE') NOT NULL,
    rate_per_day DECIMAL(10, 2) NOT NULL,
    status       ENUM('AVAILABLE', 'OCCUPIED', 'MAINTENANCE') NOT NULL DEFAULT 'AVAILABLE'
) ENGINE=InnoDB;

-- 4. Bookings
CREATE TABLE IF NOT EXISTS bookings (
    booking_id     BIGINT AUTO_INCREMENT PRIMARY KEY,
    pet_id         BIGINT NOT NULL,
    room_id        BIGINT NOT NULL,
    caretaker_id   BIGINT NULL,
    service_type   ENUM('BOARDING', 'DAYCARE') NOT NULL,
    check_in_date  DATE NOT NULL,
    check_out_date DATE NOT NULL,
    grooming_addon BOOLEAN NOT NULL DEFAULT FALSE,
    status         ENUM('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bookings_pet       FOREIGN KEY (pet_id)       REFERENCES pets(pet_id),
    CONSTRAINT fk_bookings_room      FOREIGN KEY (room_id)      REFERENCES rooms(room_id),
    CONSTRAINT fk_bookings_caretaker FOREIGN KEY (caretaker_id) REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 5. Daily Care Logs
CREATE TABLE IF NOT EXISTS daily_care_logs (
    log_id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    booking_id        BIGINT NOT NULL,
    logged_by         BIGINT NOT NULL,
    log_date          DATE NOT NULL,
    morning_meal_done BOOLEAN NOT NULL DEFAULT FALSE,
    evening_meal_done BOOLEAN NOT NULL DEFAULT FALSE,
    walk_completed    BOOLEAN NOT NULL DEFAULT FALSE,
    meds_given        BOOLEAN NOT NULL DEFAULT FALSE,
    caretaker_notes   TEXT,
    updated_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_care_logs_booking FOREIGN KEY (booking_id) REFERENCES bookings(booking_id),
    CONSTRAINT fk_care_logs_user    FOREIGN KEY (logged_by)  REFERENCES users(user_id)
) ENGINE=InnoDB;

-- 6. Invoices
CREATE TABLE IF NOT EXISTS invoices (
    invoice_id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    booking_id          BIGINT NOT NULL UNIQUE,
    base_amount         DECIMAL(10, 2) NOT NULL,
    addon_amount        DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    gst_amount          DECIMAL(10, 2) NOT NULL,
    total_amount        DECIMAL(10, 2) NOT NULL,
    payment_status      ENUM('PENDING', 'PAID') NOT NULL DEFAULT 'PENDING',
    razorpay_payment_id VARCHAR(100) NULL,
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_invoices_booking FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
) ENGINE=InnoDB;

-- Seed Data: 3 Users, 2 Pets, 4 Rooms
-- Replace placeholders via /api/auth/register once Spring Security + BCrypt are added.
INSERT INTO users (full_name, email, password_hash, phone, role) VALUES
    ('HappyPets Admin', 'admin@happypets.com', 'PLACEHOLDER_REPLACE_VIA_BCRYPT', '9876543210', 'ADMIN'),
    ('Rohan Caretaker', 'rohan@happypets.com', 'PLACEHOLDER_REPLACE_VIA_BCRYPT', '9876543211', 'CARETAKER'),
    ('Priya Sharma',    'priya@happypets.com', 'PLACEHOLDER_REPLACE_VIA_BCRYPT', '9876543212', 'OWNER');

INSERT INTO pets (owner_id, name, species, breed, diet_instructions, medical_notes, vaccine_expiry_date) VALUES
    (3, 'Bruno', 'Dog', 'Golden Retriever', '2 cups kibble morning & evening, no chicken', 'Mild allergy to dust', '2027-08-15'),
    (3, 'Milo',  'Cat', 'Persian',          'Wet food morning, dry food evening',           'Needs daily brushing', '2027-11-20');

INSERT INTO rooms (room_number, room_type, rate_per_day, status) VALUES
    ('AC-101', 'AC_SUITE',        1500.00, 'AVAILABLE'),
    ('AC-102', 'AC_SUITE',        1500.00, 'AVAILABLE'),
    ('SK-201', 'STANDARD_KENNEL',  800.00, 'AVAILABLE'),
    ('DC-301', 'DAYCARE_ZONE',     500.00, 'AVAILABLE');