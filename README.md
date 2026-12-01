# Agencia de noticias · patrón Observer

Laboratorio de **Reutilización de Software (UNIR)**: patrones de comportamiento.

Cuatro reporteros publican noticias y la agencia notifica a tres tipos de suscriptores: **Web**, **Canal de TV** y **App móvil**. La notificación se resuelve con el patrón **Observer**. La aplicación tiene registro e inicio de sesión, y guarda todos los datos en el navegador.

## Ejecutar

Requisitos: Node.js 20 o superior y pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm test       # pruebas del patrón (Vitest)
pnpm build      # build de producción
```

Usuarios de demostración: `reportero1@noticias.dev` … `reportero4@noticias.dev`, con la contraseña `noticias`. También puedes registrar reporteros nuevos.

**Simular varios reporteros a la vez:** abre una pestaña por reportero. La sesión es propia de cada pestaña (`sessionStorage`), mientras que las noticias se comparten (`localStorage`). Lo que publica uno aparece al instante en las demás gracias al evento `storage`.

## El patrón en el código

| Rol de Observer | Archivo |
|---|---|
| Subject | [`src/domain/news-agency.ts`](src/domain/news-agency.ts) |
| Observer | [`src/domain/news-observer.ts`](src/domain/news-observer.ts) |
| Observadores concretos | [`src/domain/channels/`](src/domain/channels) (`WebChannel`, `TvChannel`, `MobileAppChannel`) |
| Cliente | [`src/newsroom/newsroom-service.ts`](src/newsroom/newsroom-service.ts) |
| Pruebas | [`src/domain/news-agency.test.ts`](src/domain/news-agency.test.ts) |

La persistencia también aplica Observer. [`BrowserStore`](src/storage/browser-store.ts) avisa a sus suscriptores cada vez que escribe, y React se suscribe con `useSyncExternalStore`.

## Estructura

```
src/
  domain/      patrón Observer, sin dependencias de React ni del navegador
  newsroom/    casos de uso: publicar y cambiar suscripciones
  storage/     repositorios sobre localStorage y sessionStorage
  auth/        registro, inicio de sesión y hash SHA-256
  components/  interfaz (formularios, teletipo y paneles de canal)
  app/         rutas de Next.js: /login, /register y /newsroom
docs/diagramas/  PlantUML: clases, C4, entidades y tres secuencias
```

## Diagramas

- [Clases](docs/diagramas/clases.png)
- C4: [contexto](docs/diagramas/c4-contexto.png) y [contenedores](docs/diagramas/c4-contenedores.png)
- [Entidades](docs/diagramas/entidades.png)
- Secuencias: [registro e inicio de sesión](docs/diagramas/secuencia-registro-login.png), [publicar](docs/diagramas/secuencia-publicar.png) y [suscripción](docs/diagramas/secuencia-suscripcion.png)

Para regenerarlos: `java -jar plantuml.jar -tpng docs/diagramas/*.puml`.

## Despliegue

Es una aplicación estática de Next.js que se despliega en Vercel sin configuración adicional: hay que importar el repositorio en Vercel.

> **Aviso:** es un proyecto académico. La autenticación ocurre en el cliente y los datos solo existen en el navegador de cada usuario. No es un sistema de seguridad real.
