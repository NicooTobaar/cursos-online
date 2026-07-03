package com.ucm.cursosonline.controller;

import com.ucm.cursosonline.dto.in.InstructorRequest;
import com.ucm.cursosonline.dto.out.InstructorResponse;
import com.ucm.cursosonline.service.InstructorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/instructores")
@RequiredArgsConstructor
public class InstructorController {

    private final InstructorService instructorService;

    @GetMapping
    public ResponseEntity<List<InstructorResponse>> listarTodos() {
        return ResponseEntity.ok(instructorService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<InstructorResponse> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(instructorService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<InstructorResponse> crear(@Valid @RequestBody InstructorRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(instructorService.crear(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InstructorResponse> editar(@PathVariable Integer id, @Valid @RequestBody InstructorRequest request) {
        return ResponseEntity.ok(instructorService.editar(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        instructorService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
