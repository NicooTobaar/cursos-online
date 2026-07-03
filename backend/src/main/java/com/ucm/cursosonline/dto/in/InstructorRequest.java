package com.ucm.cursosonline.dto.in;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class InstructorRequest {

    @NotBlank(message = "El nombre completo es obligatorio")
    private String nombreCompleto;

    private String bio;

    @NotBlank(message = "El email es obligatorio")
    @Email(message = "El email no tiene un formato válido")
    private String email;
}
