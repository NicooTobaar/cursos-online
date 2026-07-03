package com.ucm.cursosonline.service.impl;

import com.ucm.cursosonline.dto.in.CursoRequest;
import com.ucm.cursosonline.dto.out.CursoResponse;
import com.ucm.cursosonline.entity.Curso;
import com.ucm.cursosonline.entity.Instructor;
import com.ucm.cursosonline.error.ResourceNotFoundException;
import com.ucm.cursosonline.repository.CursoRepository;
import com.ucm.cursosonline.repository.InstructorRepository;
import com.ucm.cursosonline.service.CursoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CursoServiceImpl implements CursoService {

    private final CursoRepository cursoRepository;
    private final InstructorRepository instructorRepository;

    @Override
    public List<CursoResponse> listarTodos() {
        return cursoRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public CursoResponse buscarPorId(Integer id) {
        Curso curso = obtenerOLanzar(id);
        return toResponse(curso);
    }

    @Override
    public CursoResponse crear(CursoRequest request) {
        Instructor instructor = instructorRepository.findById(request.getInstructorId())
                .orElseThrow(() -> new ResourceNotFoundException("Instructor no encontrado con id " + request.getInstructorId()));

        Curso curso = new Curso();
        curso.setTitulo(request.getTitulo());
        curso.setDescripcion(request.getDescripcion());
        curso.setPrecio(request.getPrecio());
        curso.setDuracion(request.getDuracion());
        curso.setInstructor(instructor);

        Curso saved = cursoRepository.save(curso);
        return toResponse(saved);
    }

    @Override
    public CursoResponse editar(Integer id, CursoRequest request) {
        Curso curso = obtenerOLanzar(id);

        Instructor instructor = instructorRepository.findById(request.getInstructorId())
                .orElseThrow(() -> new ResourceNotFoundException("Instructor no encontrado con id " + request.getInstructorId()));

        curso.setTitulo(request.getTitulo());
        curso.setDescripcion(request.getDescripcion());
        curso.setPrecio(request.getPrecio());
        curso.setDuracion(request.getDuracion());
        curso.setInstructor(instructor);

        Curso saved = cursoRepository.save(curso);
        return toResponse(saved);
    }

    @Override
    public void eliminar(Integer id) {
        Curso curso = obtenerOLanzar(id);
        cursoRepository.delete(curso);
    }

    private Curso obtenerOLanzar(Integer id) {
        return cursoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Curso no encontrado con id " + id));
    }

    private CursoResponse toResponse(Curso curso) {
        return new CursoResponse(
                curso.getId(),
                curso.getTitulo(),
                curso.getDescripcion(),
                curso.getPrecio(),
                curso.getDuracion(),
                curso.getInstructor().getId(),
                curso.getInstructor().getNombreCompleto(),
                curso.getModulos() != null ? curso.getModulos().size() : 0
        );
    }
}
