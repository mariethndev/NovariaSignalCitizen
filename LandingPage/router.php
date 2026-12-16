<?php
// Routeur de développement local pour la Landing Page :
// autorise l'accès aux images partagées du dossier ../assets/ à la racine du dépôt
// (équivalent du server.fs.allow: ['..'] configuré dans Dashboard/vite.config.ts).

$uri = rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');

if (str_starts_with($uri, '/assets/')) {
    $assetsRoot = realpath(__DIR__ . '/../assets');
    $relativePath = substr($uri, strlen('/assets/'));
    $filePath = $assetsRoot ? realpath($assetsRoot . DIRECTORY_SEPARATOR . $relativePath) : false;

    if (
        $assetsRoot &&
        $filePath &&
        str_starts_with($filePath, $assetsRoot . DIRECTORY_SEPARATOR) &&
        is_file($filePath)
    ) {
        $mimes = [
            'png'  => 'image/png',
            'jpg'  => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'webp' => 'image/webp',
            'avif' => 'image/avif',
            'svg'  => 'image/svg+xml',
            'gif'  => 'image/gif',
        ];
        $ext = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
        header('Content-Type: ' . ($mimes[$ext] ?? 'application/octet-stream'));
        header('Content-Length: ' . filesize($filePath));
        readfile($filePath);
        return true;
    }

    http_response_code(404);
    return true;
}

// Laisse le serveur PHP intégré servir normalement index.html, style.css, main.js, data/faq.json…
return false;
