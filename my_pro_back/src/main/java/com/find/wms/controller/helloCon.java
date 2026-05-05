package com.find.wms.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class helloCon {

    @GetMapping("/api/auth/hello")
    public String hello() {
        return "Hello, World!";
    }
}
