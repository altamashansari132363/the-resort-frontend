package com.example.theresort.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "package_id", nullable = false)
    private ResortPackage resortPackage;

    private Double amount;

    private String paymentStatus;

    private LocalDateTime bookingDate;

    public Booking() {
    }

    public Booking(Long id, User user, ResortPackage resortPackage, Double amount, String paymentStatus,
            LocalDateTime bookingDate) {
        this.id = id;
        this.user = user;
        this.resortPackage = resortPackage;
        this.amount = amount;
        this.paymentStatus = paymentStatus;
        this.bookingDate = bookingDate;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public ResortPackage getResortPackage() {
        return resortPackage;
    }

    public void setResortPackage(ResortPackage resortPackage) {
        this.resortPackage = resortPackage;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public LocalDateTime getBookingDate() {
        return bookingDate;
    }

    public void setBookingDate(LocalDateTime bookingDate) {
        this.bookingDate = bookingDate;
    }

    // Builder pattern
    public static BookingBuilder builder() {
        return new BookingBuilder();
    }

    public static class BookingBuilder {
        private Long id;
        private User user;
        private ResortPackage resortPackage;
        private Double amount;
        private String paymentStatus;
        private LocalDateTime bookingDate;

        public BookingBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public BookingBuilder user(User user) {
            this.user = user;
            return this;
        }

        public BookingBuilder resortPackage(ResortPackage resortPackage) {
            this.resortPackage = resortPackage;
            return this;
        }

        public BookingBuilder amount(Double amount) {
            this.amount = amount;
            return this;
        }

        public BookingBuilder paymentStatus(String paymentStatus) {
            this.paymentStatus = paymentStatus;
            return this;
        }

        public BookingBuilder bookingDate(LocalDateTime bookingDate) {
            this.bookingDate = bookingDate;
            return this;
        }

        public Booking build() {
            return new Booking(id, user, resortPackage, amount, paymentStatus, bookingDate);
        }
    }
}
