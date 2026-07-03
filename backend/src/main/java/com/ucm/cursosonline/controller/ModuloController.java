package com.ucm.cursosonline.controller;

import com.ucm.cursosonline.dto.in.ModuloRequest;
import com.ucm.cursosonline.dto.out.ModuloResponse;
import com.ucm.cursosonline.service.ModuloService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/modulos")
@RequiredArgsConstructor
public class ModuloController {

    private final ModuloService moduloService;

    @GetMapping
    public ResponseEntity<List<ModuloResponse>> listarTodos(
            @RequestParam(required = false) Integer cursoId) {
        if (cursoId != null) {
            return ResponseEntity.ok(moduloService.listarPorCurso(cursoId));
        }
        return ResponseEntity.ok(moduloService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ModuloResponse> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(moduloService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<ModuloResponse> crear(@Valid @RequestBody ModuloRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(moduloService.crear(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ModuloResponse> editar(@PathVariable Integer id, @Valid @RequestBody ModuloRequest request) {
        return ResponseEntity.ok(moduloService.editar(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        moduloService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
