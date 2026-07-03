package com.ucm.cursosonline.service;

import com.ucm.cursosonline.dto.in.InscripcionRequest;
import com.ucm.cursosonline.dto.in.InscripcionUpdateRequest;
import com.ucm.cursosonline.dto.out.InscripcionResponse;

import java.util.List;

public interface InscripcionService {

    // ADMIN: ver todas las inscripciones del sistema
    List<InscripcionResponse> listarTodas();

    // USER: ver solo las inscripciones del usuario autenticado
    List<InscripcionResponse> listarPorUsuarioAutenticado(String username);

    InscripcionResponse buscarPorId(Integer id);

    // USER: inscribirse a un curso
    InscripcionResponse inscribirse(String username, InscripcionRequest request);

    // ADMIN: actualizar estado/progreso de una inscripción
    InscripcionResponse actualizar(Integer id, InscripcionUpdateRequest request);

    // ADMIN: eliminar una inscripción
    void eliminar(Integer id);
}
