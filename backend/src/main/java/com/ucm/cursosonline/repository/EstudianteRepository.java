package com.ucm.cursosonline.repository;

import com.ucm.cursosonline.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EstudianteRepository extends JpaRepository<Estudiante, Integer> {
    Optional<Estudiante> findByUserUsername(String username);
}
