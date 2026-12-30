package com.lalalaa;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@EnableTransactionManagement
@SpringBootApplication
public class LalalaaApplication {
    public static void main(String[] args) {
        SpringApplication.run(LalalaaApplication.class, args);
    }
}
