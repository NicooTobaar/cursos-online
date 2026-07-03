package com.ucm.cursosonline.service;

import com.ucm.cursosonline.dto.in.CursoRequest;
import com.ucm.cursosonline.dto.out.CursoResponse;

import java.util.List;

public interface CursoService {
    List<CursoResponse> listarTodos();
    CursoResponse buscarPorId(Integer id);
    CursoResponse crear(CursoRequest request);
    CursoResponse editar(Integer id, CursoRequest request);
    void eliminar(Integer id);
}
