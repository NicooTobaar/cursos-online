package com.ucm.cursosonline.repository;

import com.ucm.cursosonline.entity.Inscripcion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InscripcionRepository extends JpaRepository<Inscripcion, Integer> {
    List<Inscripcion> findByEstudianteId(Integer estudianteId);
    List<Inscripcion> findByEstudianteUserUsername(String username);
    List<Inscripcion> findByCursoId(Integer cursoId);
}
