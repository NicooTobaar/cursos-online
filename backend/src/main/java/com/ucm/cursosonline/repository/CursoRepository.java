package com.ucm.cursosonline.repository;

import com.ucm.cursosonline.entity.Curso;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CursoRepository extends JpaRepository<Curso, Integer> {
    List<Curso> findByTituloContainingIgnoreCase(String titulo);
}
