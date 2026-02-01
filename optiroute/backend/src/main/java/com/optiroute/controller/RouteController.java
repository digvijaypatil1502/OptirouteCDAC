package com.optiroute.controller;

import com.optiroute.dto.RouteSuggestionResponse;
import com.optiroute.service.RouteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/routes")
@CrossOrigin(origins = "*")
public class RouteController {

    @Autowired
    private RouteService routeService;

    @GetMapping("/suggest")
    public ResponseEntity<?> suggestRoutes(@RequestParam String from, @RequestParam String to) {
        try {
            System.out.println("Searching routes for: " + from + " -> " + to);
            return ResponseEntity.ok(routeService.getSuggestions(from, to));
        } catch (Exception e) {
            System.out.println("Error searching routes: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}
