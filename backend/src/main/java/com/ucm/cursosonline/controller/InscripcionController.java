package com.ucm.cursosonline.controller;

import com.ucm.cursosonline.dto.in.InscripcionRequest;
import com.ucm.cursosonline.dto.in.InscripcionUpdateRequest;
import com.ucm.cursosonline.dto.out.InscripcionResponse;
import com.ucm.cursosonline.service.InscripcionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inscripciones")
@RequiredArgsConstructor
public class InscripcionController {

    private final InscripcionService inscripcionService;

    /**
     * GET /api/inscripciones
     * - ADMIN: ve todas las inscripciones del sistema
     * - USER: ve únicamente las suyas
     */
    @GetMapping
    public ResponseEntity<List<InscripcionResponse>> listar() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        boolean esAdmin = auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        if (esAdmin) {
            return ResponseEntity.ok(inscripcionService.listarTodas());
        }
        return ResponseEntity.ok(inscripcionService.listarPorUsuarioAutenticado(auth.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<InscripcionResponse> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(inscripcionService.buscarPorId(id));
    }

    /**
     * POST /api/inscripciones
     * USER se inscribe a un curso (también permitido para ADMIN si lo requiere)
     */
    @PostMapping
    public ResponseEntity<InscripcionResponse> inscribirse(@Valid @RequestBody InscripcionRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        InscripcionResponse response = inscripcionService.inscribirse(auth.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * PUT /api/inscripciones/{id}
     * Solo ADMIN puede cambiar estado/progreso de cualquier inscripción
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<InscripcionResponse> actualizar(@PathVariable Integer id,
                                                           @Valid @RequestBody InscripcionUpdateRequest request) {
        return ResponseEntity.ok(inscripcionService.actualizar(id, request));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        inscripcionService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
