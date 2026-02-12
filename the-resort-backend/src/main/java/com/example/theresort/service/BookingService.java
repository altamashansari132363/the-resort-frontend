package com.example.theresort.service;

import com.example.theresort.entity.Booking;
import com.example.theresort.entity.ResortPackage;
import com.example.theresort.entity.User;
import com.example.theresort.repository.BookingRepository;
import com.example.theresort.repository.ResortPackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ResortPackageRepository packageRepository;

    public Booking createBooking(User user, Long packageId, Double amount) {
        ResortPackage resortPackage = packageRepository.findById(packageId)
                .orElseThrow(() -> new RuntimeException("Package not found"));

        Booking booking = Booking.builder()
                .user(user)
                .resortPackage(resortPackage)
                .amount(amount)
                .paymentStatus("SUCCESS")
                .bookingDate(LocalDateTime.now())
                .build();

        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookings(User user) {
        return bookingRepository.findByUser(user);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Map<String, Object> getAdminStats() {
        List<Booking> allBookings = bookingRepository.findAll();
        double totalRevenue = allBookings.stream().mapToDouble(Booking::getAmount).sum();
        long totalBookings = allBookings.size();

        return Map.of(
                "totalBookings", totalBookings,
                "totalRevenue", totalRevenue,
                "bookings", allBookings);
    }
}
