package com.ucm.cursosonline.dto.in;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class InscripcionUpdateRequest {

    @NotBlank(message = "El estado es obligatorio")
    private String estado; // activa, completada, cancelada

    @Min(value = 0, message = "El progreso mínimo es 0")
    @Max(value = 100, message = "El progreso máximo es 100")
    private Integer progreso;
}
