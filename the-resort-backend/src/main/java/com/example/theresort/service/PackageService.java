package com.example.theresort.service;

import com.example.theresort.entity.ResortPackage;
import com.example.theresort.repository.ResortPackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PackageService {

    @Autowired
    private ResortPackageRepository packageRepository;

    public List<ResortPackage> getAllPackages() {
        return packageRepository.findAll();
    }

    public ResortPackage getPackageById(Long id) {
        return packageRepository.findById(id).orElse(null);
    }
}
