package com.oumaimabimesmaren.studentsystem.dto;

import lombok.Data;

@Data
public class QrCodeRequestDTO {
    private String text;
    private int width = 300;
    private int height = 300;
}
