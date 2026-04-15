package com.libmanager.repository;

import com.libmanager.entity.Feedback; // Am pus entity la singular conform erorii tale
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
}