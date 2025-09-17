
<?php

// Incluir la libreria PHPMailer
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

require 'PHPMailer/Exception.php';
require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';

// Inicio
$mail = new PHPMailer(true);

try {
    if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $nombre = $_POST["nombre"];
    $email = $_POST["email"];
    $phone = $_POST["phone"];
    $cliente = $_POST["client"];
    $message = $_POST["message"];
   


    // Configuracion SMTP
    $mail->SMTPDebug = SMTP::DEBUG_SERVER;                         // Mostrar salida (Desactivar en producción)
    $mail->isSMTP();                                               // Activar envio SMTP
    $mail->Host  = 'mail.happylifehomehealthagency.com';                     // Servidor SMTP
    $mail->SMTPAuth  = true;                                       // Identificacion SMTP
    $mail->Username  = 'happylife@happylifehomehealthagency.com';                  // Usuario SMTP
    $mail->Password  = 'happylife.123456';	          // Contraseña SMTP
    $mail->SMTPSecure = 'ssl';
    $mail->Port  = 465;
    $mail->setFrom('happylife@happylifehomehealthagency.com', 'Web site, Happy life');                // Remitente del correo

    // Destinatarios
    $mail->addAddress('Happylifehomehealthagency@gmail.com', 'Happy life');  // Email y nombre del destinatario

    // Contenido del correo
    $mail->isHTML(true);
    $mail->Subject = "Nuevo mensaje del formulario de Contacto";
    $mail->Body  = "Name:". $nombre . "<br/>" . "Phone Number:" . "<br/>" . $phone ."<br/>". "Email:" . $email . "<br/>" . "From: ". $cliente 
    ."<br/>". "Mesage: " . $message;

    $mail->send();

     
      exit();
    }
} 
catch (Exception $e) {
    echo "El mensaje no se ha enviado. Mailer Error: {$mail->ErrorInfo}";
}

?>