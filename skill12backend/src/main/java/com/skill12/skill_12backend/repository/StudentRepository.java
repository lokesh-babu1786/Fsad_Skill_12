package com.skill12.skill_12backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.skill12.skill_12backend.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}