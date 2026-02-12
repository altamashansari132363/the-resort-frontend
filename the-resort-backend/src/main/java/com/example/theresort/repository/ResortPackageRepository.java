package com.example.theresort.repository;

import com.example.theresort.entity.ResortPackage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ResortPackageRepository extends JpaRepository<ResortPackage, Long> {
}
