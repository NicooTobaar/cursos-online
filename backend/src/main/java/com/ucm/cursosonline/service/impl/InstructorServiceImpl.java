package com.ucm.cursosonline.service.impl;

import com.ucm.cursosonline.dto.in.InstructorRequest;
import com.ucm.cursosonline.dto.out.InstructorResponse;
import com.ucm.cursosonline.entity.Instructor;
import com.ucm.cursosonline.error.ResourceNotFoundException;
import com.ucm.cursosonline.repository.InstructorRepository;
import com.ucm.cursosonline.service.InstructorService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InstructorServiceImpl implements InstructorService {

    private final InstructorRepository instructorRepository;

    @Override
    public List<InstructorResponse> listarTodos() {
        return instructorRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public InstructorResponse buscarPorId(Integer id) {
        Instructor instructor = obtenerOLanzar(id);
        return toResponse(instructor);
    }

    @Override
    public InstructorResponse crear(InstructorRequest request) {
        Instructor instructor = new Instructor();
        instructor.setNombreCompleto(request.getNombreCompleto());
        instructor.setBio(request.getBio());
        instructor.setEmail(request.getEmail());
        Instructor saved = instructorRepository.save(instructor);
        return toResponse(saved);
    }

    @Override
    public InstructorResponse editar(Integer id, InstructorRequest request) {
        Instructor instructor = obtenerOLanzar(id);
        instructor.setNombreCompleto(request.getNombreCompleto());
        instructor.setBio(request.getBio());
        instructor.setEmail(request.getEmail());
        Instructor saved = instructorRepository.save(instructor);
        return toResponse(saved);
    }

    @Override
    public void eliminar(Integer id) {
        Instructor instructor = obtenerOLanzar(id);
        instructorRepository.delete(instructor);
    }

    private Instructor obtenerOLanzar(Integer id) {
        return instructorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Instructor no encontrado con id " + id));
    }

    private InstructorResponse toResponse(Instructor instructor) {
        return new InstructorResponse(
                instructor.getId(),
                instructor.getNombreCompleto(),
                instructor.getBio(),
                instructor.getEmail()
        );
    }
}
