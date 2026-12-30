package com.lalalaa.common;

import java.util.*;
import org.slf4j.MDC;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
class Errors {
    record Problem(String code, String message, Map<String,String> fields, String correlationId) {}

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    Problem invalid(MethodArgumentNotValidException e) {
        var fields = new TreeMap<String,String>();
        e.getBindingResult().getFieldErrors().forEach(f -> fields.put(f.getField(), "Invalid value"));
        return new Problem("VALIDATION", "Check the submitted fields", fields, MDC.get("correlationId"));
    }

    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    Problem failure() {
        return new Problem("INTERNAL", "Request failed", Map.of(), MDC.get("correlationId"));
    }
}
