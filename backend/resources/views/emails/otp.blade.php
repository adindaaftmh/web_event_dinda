<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Verifikasi Email</title>
</head>
<body>
    <h2>Halo {{ $user->name }},</h2>
    <p>Kode OTP kamu adalah:</p>
    <h1 style="color: blue;">{{ $otp }}</h1>
    <p>Kode ini hanya berlaku selama 5 menit.</p>
</body>
</html>
