package com.optiroute.controller;

import com.optiroute.service.RouteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/routes")
public class RouteController {

    private static final Logger log = LoggerFactory.getLogger(RouteController.class);

    @Autowired
    private RouteService routeService;

    @GetMapping("/suggest")
    public ResponseEntity<?> suggestRoutes(
            @RequestParam String from,
            @RequestParam String to,
            @RequestParam(defaultValue = "0.5") Double timeWeight,
            @RequestParam(defaultValue = "0.5") Double costWeight) {
        try {
            // Validate weights
            if (Math.abs((timeWeight + costWeight) - 1.0) > 0.001) {
                return ResponseEntity.badRequest().body("Error: Sum of weights must be 1.0");
            }
            if (timeWeight < 0 || timeWeight > 1 || costWeight < 0 || costWeight > 1) {
                return ResponseEntity.badRequest().body("Error: Weights must be between 0 and 1");
            }

            log.debug("Route search requested");
            return ResponseEntity.ok(routeService.getSuggestions(from, to, timeWeight, costWeight));
        } catch (Exception e) {
            log.error("Route search failed", e);
            return ResponseEntity.internalServerError().body("Unable to search routes right now.");
        }
    }

}
