package com.ucm.cursosonline.service;

import com.ucm.cursosonline.dto.in.ModuloRequest;
import com.ucm.cursosonline.dto.out.ModuloResponse;

import java.util.List;

public interface ModuloService {
    List<ModuloResponse> listarTodos();
    List<ModuloResponse> listarPorCurso(Integer cursoId);
    ModuloResponse buscarPorId(Integer id);
    ModuloResponse crear(ModuloRequest request);
    ModuloResponse editar(Integer id, ModuloRequest request);
    void eliminar(Integer id);
}
