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

try{

    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        // Recopilar datos del formulario
        $nombre = $_POST["nombre"];
        $email = $_POST["email"];
        $phone = $_POST["telefono"];
        $fecha = $_POST["fecha"];
        $direccion = $_POST["direccion"];
        $apartamento = $_POST["apartamento"];
        $ciudad = $_POST["ciudad"];
        $state = $_POST["state"];
        $codigo = $_POST["codigo"];
        $medicaid = $_POST["medicaid"];
    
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
    $mail->Subject = "Nuevo mensaje del formulario del formulario de services";
    $mail->Body  = "Name:". $nombre ."<br/>". "fecha:". $fecha. "<br/>" . "Phone Number:" . $phone ."<br/>". "Email:" . $email . "<br/>" . "state: ". $state ."<br/>"."direccion:" .$direccion ."<br/>"."city: " .$ciudad ."<br/>"."apartamento: " 
    .$apartamento ."<br/>"."Zip-code" .$codigo ."<br/>". "Medicaid: " . $medicaid;

    $mail->send();
      exit();
    }
}
catch (Exception $e) {
    echo "El mensaje no se ha enviado. Mailer Error: {$mail->ErrorInfo}";
}

?>