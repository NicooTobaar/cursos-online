package com.ucm.cursosonline.service.impl;

import com.ucm.cursosonline.dto.in.ModuloRequest;
import com.ucm.cursosonline.dto.out.ModuloResponse;
import com.ucm.cursosonline.entity.Curso;
import com.ucm.cursosonline.entity.Modulo;
import com.ucm.cursosonline.error.ResourceNotFoundException;
import com.ucm.cursosonline.repository.CursoRepository;
import com.ucm.cursosonline.repository.ModuloRepository;
import com.ucm.cursosonline.service.ModuloService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ModuloServiceImpl implements ModuloService {

    private final ModuloRepository moduloRepository;
    private final CursoRepository cursoRepository;

    @Override
    public List<ModuloResponse> listarTodos() {
        return moduloRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public List<ModuloResponse> listarPorCurso(Integer cursoId) {
        return moduloRepository.findByCursoIdOrderByOrdenAsc(cursoId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public ModuloResponse buscarPorId(Integer id) {
        Modulo modulo = obtenerOLanzar(id);
        return toResponse(modulo);
    }

    @Override
    public ModuloResponse crear(ModuloRequest request) {
        Curso curso = cursoRepository.findById(request.getCursoId())
                .orElseThrow(() -> new ResourceNotFoundException("Curso no encontrado con id " + request.getCursoId()));

        Modulo modulo = new Modulo();
        modulo.setTitulo(request.getTitulo());
        modulo.setOrden(request.getOrden());
        modulo.setUrlVideo(request.getUrlVideo());
        modulo.setCurso(curso);

        Modulo saved = moduloRepository.save(modulo);
        return toResponse(saved);
    }

    @Override
    public ModuloResponse editar(Integer id, ModuloRequest request) {
        Modulo modulo = obtenerOLanzar(id);

        Curso curso = cursoRepository.findById(request.getCursoId())
                .orElseThrow(() -> new ResourceNotFoundException("Curso no encontrado con id " + request.getCursoId()));

        modulo.setTitulo(request.getTitulo());
        modulo.setOrden(request.getOrden());
        modulo.setUrlVideo(request.getUrlVideo());
        modulo.setCurso(curso);

        Modulo saved = moduloRepository.save(modulo);
        return toResponse(saved);
    }

    @Override
    public void eliminar(Integer id) {
        Modulo modulo = obtenerOLanzar(id);
        moduloRepository.delete(modulo);
    }

    private Modulo obtenerOLanzar(Integer id) {
        return moduloRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Módulo no encontrado con id " + id));
    }

    private ModuloResponse toResponse(Modulo modulo) {
        return new ModuloResponse(
                modulo.getId(),
                modulo.getTitulo(),
                modulo.getOrden(),
                modulo.getUrlVideo(),
                modulo.getCurso().getId()
        );
    }
}
