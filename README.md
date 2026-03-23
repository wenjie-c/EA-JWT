# Seminario 7 EA — JWT (Arquitectura Profesional)
> La sintaxis antigua que aparece en algunas partes de angular no es mia.

## Referencias
- [Status Code en angular](https://rubenperegrina.com/typing-http-error-response-with-httpstatuscode-in-angular)
- [Goto pero en rutas de angular](https://stackoverflow.com/questions/47010159/how-to-redirect-to-a-new-page-in-angular-4-through-button-click)
- [Video conceptual](https://www.youtube.com/watch?v=fyTxwIa-1U0)
- [Video de implementacion](https://www.youtube.com/watch?v=qVUr4YC6ZXA)

## IA Generativa
ChatGPT solamente para formatear correctamente el comentario de la las rutas `usuarios/signIn`, `auth/admin` y todos los demas para que no se queje.

## Respuestas
1. Què passaria si un usuari canvia el seu rol a "admin" manualment dins del token al navegador? El servidor ho detectaria?
Els tokens estan firmats amb una clau privada que solament la té el servidor. Si alteras aquest token doncs llavors no pasaria del `jwt.verify()`.
2. Per què és millor guardar el rol al token en lloc de consultar la base de dades a cada petició a una ruta protegida?
Perque així estigui més protegit, y la resposta previa.
