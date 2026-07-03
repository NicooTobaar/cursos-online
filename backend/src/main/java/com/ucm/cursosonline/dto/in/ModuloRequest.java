package com.ucm.cursosonline.dto.in;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ModuloRequest {

    @NotBlank(message = "El título es obligatorio")
    private String titulo;

    @NotNull(message = "El orden es obligatorio")
    private Integer orden;

    private String urlVideo;

    @NotNull(message = "El curso es obligatorio")
    private Integer cursoId;
}
