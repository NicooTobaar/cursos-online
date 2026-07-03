package com.ucm.cursosonline.repository;

import com.ucm.cursosonline.entity.Modulo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ModuloRepository extends JpaRepository<Modulo, Integer> {
    List<Modulo> findByCursoIdOrderByOrdenAsc(Integer cursoId);
}
