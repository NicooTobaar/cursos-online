package com.ucm.cursosonline.repository;

import com.ucm.cursosonline.entity.Instructor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InstructorRepository extends JpaRepository<Instructor, Integer> {
}
