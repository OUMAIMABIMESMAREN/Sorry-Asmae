package com.oumaimabimesmaren.studentsystem.controlleur;

import com.oumaimabimesmaren.studentsystem.dto.QrCodeRequestDTO;
import com.oumaimabimesmaren.studentsystem.service.QRCodeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/qrcode")
public class QRCodeController {

    @Autowired
    private QRCodeService qrCodeService;

    @GetMapping("/generate")
    public ResponseEntity<String> generateTicket(
            @RequestParam String text,
            @RequestParam(defaultValue = "300") int width,
            @RequestParam(defaultValue = "300") int height) {
        try {
            String qrCodeImage = qrCodeService.generateQRCodeImage(text, width, height);
            return ResponseEntity.ok(qrCodeImage);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to generate QR code: " + e.getMessage());
        }
    }
    @PostMapping("/generate/one")
    @PreAuthorize("hasRole('PARTICIPANT')")
    public ResponseEntity<String> generateTicket(@RequestBody QrCodeRequestDTO request) {
        try {
            String qrCodeImage = qrCodeService.generateQRCodeImage(request.getText(), request.getWidth(), request.getHeight());
            return ResponseEntity.ok(qrCodeImage);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to generate QR code: " + e.getMessage());
        }
    }

} 