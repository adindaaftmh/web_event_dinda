<html>
  <body style="text-align:center;">
    <h1>Sertifikat Kegiatan</h1>
    <p>Diberikan kepada <b>{{ $user->name }}</b></p>
    <p>Untuk mengikuti kegiatan <b>{{ $event->title }}</b></p>
    <p>Tanggal: {{ $event->start_at->format('d-m-Y') }}</p>
  </body>
</html>
