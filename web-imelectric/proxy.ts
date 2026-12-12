import { NextResponse } from "next/server";

// Sitio fuera de línea: todas las direcciones responden con este aviso.
// Para volver a publicar el sitio basta con revertir este commit.
const aviso = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Sitio fuera de línea</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0a0f18;color:#cbd5e1;font-family:system-ui,sans-serif;text-align:center}
main{max-width:32rem;padding:1.5rem}
h1{color:#fff;font-size:1.5rem}
a{color:#60a5fa}
</style>
</head>
<body>
<main>
<h1>IMELECTRIC S.A.S. en liquidación</h1>
<p>Este sitio se encuentra fuera de línea. La sociedad no está operando.</p>
<p>Para asuntos de la liquidación o de sus datos personales:<br>
<a href="mailto:contacto@imelectric.es">contacto@imelectric.es</a></p>
</main>
</body>
</html>`;

export function proxy() {
  return new NextResponse(aviso, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const config = { matcher: "/:path*" };
