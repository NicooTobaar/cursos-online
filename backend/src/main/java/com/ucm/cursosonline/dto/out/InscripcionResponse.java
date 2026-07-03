package com.ucm.cursosonline.dto.out;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class InscripcionResponse {
    private Integer id;
    private LocalDate fechaInscripcion;
    private String estado;
    private Integer progreso;
    private Integer estudianteId;
    private String estudianteNombre;
    private Integer cursoId;
    private String cursoTitulo;
}
