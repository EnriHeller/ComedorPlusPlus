package ar.uba.fi.ingsoft1.product_example.recoverpassword;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/email")
@RequiredArgsConstructor
public class EmailController {

    private final EmailService emailService;

    @PostMapping("/send-test")
    @ResponseStatus(HttpStatus.OK)
    public String sendTestEmail(@RequestParam String to) {
        String subject = "Correo de prueba";
        String body = "¡Hola! Este es un correo de prueba enviado desde Spring Boot.";

        emailService.sendEmail(to, subject, body);
        return "Correo enviado a " + to;
    }
}
