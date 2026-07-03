package com.ucm.cursosonline.dto.in;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class InscripcionRequest {

    @NotNull(message = "El curso es obligatorio")
    private Integer cursoId;
}
