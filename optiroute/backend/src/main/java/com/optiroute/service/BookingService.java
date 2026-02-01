package com.optiroute.service;

import com.optiroute.dto.BookingRequest;
import com.optiroute.model.Booking;
import com.optiroute.model.DirectRoute;
import com.optiroute.model.User;
import com.optiroute.repository.BookingRepository;
import com.optiroute.repository.DirectRouteRepository;
import com.optiroute.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingService {

        @Autowired
        private BookingRepository bookingRepository;

        @Autowired
        private UserRepository userRepository;

        @Autowired
        private DirectRouteRepository directRouteRepository;

        @Transactional
        public Booking createBooking(String userEmail, BookingRequest request) {
                User user = userRepository.findByEmail(userEmail)
                                .orElseThrow(() -> new RuntimeException("User not found: " + userEmail));

                DirectRoute route = directRouteRepository.findById(request.getRouteId())
                                .orElseThrow(() -> new RuntimeException("Route not found: " + request.getRouteId()));

                Booking booking = Booking.builder()
                                .user(user)
                                .fromCity(route.getFromLocation().getName())
                                .toCity(route.getToLocation().getName())
                                .journeyDate(request.getJourneyDate())
                                .transportType(route.getTransportType().name())
                                .cost(route.getCost())
                                .durationMinutes(route.getDurationMinutes())
                                .operator(route.getOperator())
                                .status("CONFIRMED")
                                .bookingTime(LocalDateTime.now())
                                .build();

                return bookingRepository.save(booking);
        }

        public List<Booking> getUserBookings(String userEmail) {
                User user = userRepository.findByEmail(userEmail)
                                .orElseThrow(() -> new RuntimeException("User not found: " + userEmail));

                return bookingRepository.findByUserOrderByBookingTimeDesc(user);
        }
}
