package com.ucm.cursosonline.dto.out;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class InstructorResponse {
    private Integer id;
    private String nombreCompleto;
    private String bio;
    private String email;
}
