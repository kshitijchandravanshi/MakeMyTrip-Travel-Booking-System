
package com.makemytrip.makemytrip.controllers;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:3000")
public class FlightStatusController  {

    @GetMapping
    public List<Map<String, Object>> getFlights() {

        List<Map<String, Object>> flights = new ArrayList<>();

        flights.add(createFlight(
            1, "AI 101", "Pune", "Delhi",
            "On Time", "10:00 AM", "12:15 PM",
            "No delay"
        ));

        flights.add(createFlight(
            2, "6E 204", "Mumbai", "Bengaluru",
            "Delayed by 1h", "12:00 PM", "01:30 PM",
            "Operational delay"
        ));

        flights.add(createFlight(
            3, "QP 135", "Delhi", "Pune",
            "Boarding", "01:30 PM", "03:40 PM",
            "Proceed to boarding gate"
        ));

        return flights;
    }

    private Map<String, Object> createFlight(
        int id, String flightNo,
        String from, String to,
        String status, String departure,
        String arrival, String reason
    ) {
        Map<String, Object> flight = new LinkedHashMap<>();

        flight.put("id", id);
        flight.put("flightNo", flightNo);
        flight.put("from", from);
        flight.put("to", to);
        flight.put("status", status);
        flight.put("departure", departure);
        flight.put("arrival", arrival);
        flight.put("reason", reason);

        return flight;
    }
}
