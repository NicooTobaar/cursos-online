package com.ucm.cursosonline.dto.out;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CursoResponse {
    private Integer id;
    private String titulo;
    private String descripcion;
    private BigDecimal precio;
    private Integer duracion;
    private Integer instructorId;
    private String instructorNombre;
    private int cantidadModulos;
}
