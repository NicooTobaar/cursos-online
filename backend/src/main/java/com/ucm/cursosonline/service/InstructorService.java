package com.ucm.cursosonline.service;

import com.ucm.cursosonline.dto.in.InstructorRequest;
import com.ucm.cursosonline.dto.out.InstructorResponse;

import java.util.List;

public interface InstructorService {
    List<InstructorResponse> listarTodos();
    InstructorResponse buscarPorId(Integer id);
    InstructorResponse crear(InstructorRequest request);
    InstructorResponse editar(Integer id, InstructorRequest request);
    void eliminar(Integer id);
}
