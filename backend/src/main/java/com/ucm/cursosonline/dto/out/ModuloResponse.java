package com.ucm.cursosonline.dto.out;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ModuloResponse {
    private Integer id;
    private String titulo;
    private Integer orden;
    private String urlVideo;
    private Integer cursoId;
}
