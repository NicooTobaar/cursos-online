package com.ucm.cursosonline.service.impl;

import com.ucm.cursosonline.dto.in.InscripcionRequest;
import com.ucm.cursosonline.dto.in.InscripcionUpdateRequest;
import com.ucm.cursosonline.dto.out.InscripcionResponse;
import com.ucm.cursosonline.entity.Curso;
import com.ucm.cursosonline.entity.Estudiante;
import com.ucm.cursosonline.entity.Inscripcion;
import com.ucm.cursosonline.error.ConflictException;
import com.ucm.cursosonline.error.ResourceNotFoundException;
import com.ucm.cursosonline.repository.CursoRepository;
import com.ucm.cursosonline.repository.EstudianteRepository;
import com.ucm.cursosonline.repository.InscripcionRepository;
import com.ucm.cursosonline.service.InscripcionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InscripcionServiceImpl implements InscripcionService {

    private final InscripcionRepository inscripcionRepository;
    private final EstudianteRepository estudianteRepository;
    private final CursoRepository cursoRepository;

    @Override
    public List<InscripcionResponse> listarTodas() {
        return inscripcionRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public List<InscripcionResponse> listarPorUsuarioAutenticado(String username) {
        return inscripcionRepository.findByEstudianteUserUsername(username).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public InscripcionResponse buscarPorId(Integer id) {
        return toResponse(obtenerOLanzar(id));
    }

    @Override
    public InscripcionResponse inscribirse(String username, InscripcionRequest request) {
        Estudiante estudiante = estudianteRepository.findByUserUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Perfil de estudiante no encontrado para el usuario " + username));

        Curso curso = cursoRepository.findById(request.getCursoId())
                .orElseThrow(() -> new ResourceNotFoundException("Curso no encontrado con id " + request.getCursoId()));

        boolean yaInscrito = inscripcionRepository.findByEstudianteId(estudiante.getId()).stream()
                .anyMatch(i -> i.getCurso().getId().equals(curso.getId()) && !i.getEstado().equals("cancelada"));
        if (yaInscrito) {
            throw new ConflictException("Ya estás inscrito en este curso");
        }

        Inscripcion inscripcion = new Inscripcion();
        inscripcion.setEstudiante(estudiante);
        inscripcion.setCurso(curso);
        inscripcion.setFechaInscripcion(LocalDate.now());
        inscripcion.setEstado("activa");
        inscripcion.setProgreso(0);

        Inscripcion saved = inscripcionRepository.save(inscripcion);
        return toResponse(saved);
    }

    @Override
    public InscripcionResponse actualizar(Integer id, InscripcionUpdateRequest request) {
        Inscripcion inscripcion = obtenerOLanzar(id);
        inscripcion.setEstado(request.getEstado());
        if (request.getProgreso() != null) {
            inscripcion.setProgreso(request.getProgreso());
        }
        Inscripcion saved = inscripcionRepository.save(inscripcion);
        return toResponse(saved);
    }

    @Override
    public void eliminar(Integer id) {
        Inscripcion inscripcion = obtenerOLanzar(id);
        inscripcionRepository.delete(inscripcion);
    }

    private Inscripcion obtenerOLanzar(Integer id) {
        return inscripcionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inscripción no encontrada con id " + id));
    }

    private InscripcionResponse toResponse(Inscripcion inscripcion) {
        return new InscripcionResponse(
                inscripcion.getId(),
                inscripcion.getFechaInscripcion(),
                inscripcion.getEstado(),
                inscripcion.getProgreso(),
                inscripcion.getEstudiante().getId(),
                inscripcion.getEstudiante().getNombreCompleto(),
                inscripcion.getCurso().getId(),
                inscripcion.getCurso().getTitulo()
        );
    }
}
