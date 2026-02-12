package com.example.theresort.controller;

import com.example.theresort.entity.ResortPackage;
import com.example.theresort.service.PackageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
@CrossOrigin(origins = "http://localhost:5173")
public class PackageController {

    @Autowired
    private PackageService packageService;

    @GetMapping
    public ResponseEntity<List<ResortPackage>> getAllPackages() {
        return ResponseEntity.ok(packageService.getAllPackages());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResortPackage> getPackageById(@PathVariable Long id) {
        ResortPackage resortPackage = packageService.getPackageById(id);
        if (resortPackage != null) {
            return ResponseEntity.ok(resortPackage);
        }
        return ResponseEntity.notFound().build();
    }
}
