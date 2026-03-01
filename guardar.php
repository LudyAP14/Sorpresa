<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    $nombre = htmlspecialchars($_POST['nombre']);
    $quePensaste = htmlspecialchars($_POST['quepensaste']);
    $mensaje = htmlspecialchars($_POST['mensaje']);
    $fecha = date('Y-m-d H:i:s');

    $registro = "==========================\n";
    $registro .= "Fecha: $fecha\n";
    $registro .= "Amigos: $nombre\n";
    $registro .= "Predicción: $quePensaste\n";
    $registro .= "Mensaje: $mensaje\n";
    $registro .= "==========================\n\n";

    $archivo = "opiniones_amigos.txt";

    file_put_contents($archivo, $registro, FILE_APPEND);

    echo "Guardado";
} else {
    echo "Método no permitido";
}
?>