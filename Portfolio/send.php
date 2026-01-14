<?php

if($_SERVER["REQUEST_METHOD"] == "POST"){

    $name = htmlspecialchars(trim($_POST["name"]));
    $email = htmlspecialchars(trim($_POST["email"]));
    $message = htmlspecialchars(trim($_POST["message"]));

    if(empty($name) || empty($email) || empty($message)){
        echo "Please fill all fields.";
        exit;
    }

    $to = "adebukonlaigbekeleoluwa@gmail.com"; // YOUR EMAIL
    $subject = "New Portfolio Message";
    
    $body = "
    Name: $name\n
    Email: $email\n
    Message:\n$message
    ";

    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    if(mail($to, $subject, $body, $headers)){
        echo "success";
    } else {
        echo "error";
    }
}
?>
