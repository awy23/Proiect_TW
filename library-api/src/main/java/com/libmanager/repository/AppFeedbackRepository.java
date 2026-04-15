package com.libmanager.repository;

import com.libmanager.entity.AppFeedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppFeedbackRepository extends JpaRepository<AppFeedback, Long> {
}