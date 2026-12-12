# Orvix Dental

Sitio web estático responsive para consultorio dental. No requiere framework ni proceso de compilación.

## Ejecutar localmente

Recomendado: servirlo mediante HTTP local (no abrir `index.html` como archivo).

```bash
cd orvix-dental
python -m http.server 8000
```

Abre http://localhost:8000

También puedes usar la extensión Live Server de VS Code.

## Integraciones incluidas

- **Chat LeadConnector:** carga `loader.js` al pulsar «Abrir chat». Se presenta sobre un fondo modal propio, con botón de cierre, cierre con Escape y ajuste de tamaño para móvil. La ventana interna sigue siendo renderizada por el proveedor.
- **Calendario Digital Owner System:** iframe real dentro de un modal y `form_embed.js` cargado una sola vez.
- **Seguimiento Digital Owner System:** script original e identificador proporcionado. Por privacidad, solo se inyecta después de que la persona acepta analítica. Si se necesita otra política de consentimiento, ajústala con asesoría legal y técnica.

Los scripts se cargan desde los dominios originales. Su funcionamiento final depende de que los servicios, IDs, dominios permitidos y cuenta del proveedor estén activos. No se han simulado widgets.

## Personalización antes de publicar

1. Edita `assets/js/config.js` y confirma nombre, dirección, teléfono, correo e identificadores.
2. Sustituye imágenes SVG provisionales de `assets/images/` por fotografías reales autorizadas del consultorio y equipo.
3. Completa la ubicación, horarios, perfiles y cédulas profesionales, servicios realmente disponibles y testimonios autorizados.
4. Completa y valida `privacy.html` y `cookies.html` con el responsable del tratamiento y asesoría legal. El aviso actual es un borrador.
5. Prueba calendario, chat y analítica en el dominio final y en móvil. Revisa la consola y la pestaña Network.

## Publicar y conectar dominio

1. Sube el contenido de esta carpeta a un hosting estático (Netlify, Cloudflare Pages, GitHub Pages o hosting de tu proveedor).
2. Enlaza un repositorio Git o arrastra la carpeta al panel del proveedor.
3. Añade tu dominio en la configuración del hosting.
4. En el panel de tu registrador, configura los registros DNS que indique el hosting (normalmente CNAME para `www` y A/ALIAS para el dominio raíz).
5. Activa HTTPS y espera la propagación DNS.
6. Abre el sitio publicado y prueba todas las integraciones desde el dominio definitivo.

## Estructura

```text
orvix-dental/
├── index.html
├── privacy.html
├── cookies.html
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/config.js
    ├── js/main.js
    └── images/
```

## Notas técnicas

- Los botones internos y enlaces navegan a sus secciones.
- Los modales de citas y chat cierran con botón, clic en el fondo o Escape.
- El menú móvil tiene estado accesible.
- Se respeta `prefers-reduced-motion`.
- No se solicita información personal en formularios propios.
- Los scripts de terceros pueden establecer cookies o realizar solicitudes propias; el consentimiento de analítica no bloquea por sí solo el chat o calendario.


### Responsive y chat integrado
- `assets/css/responsive.css` contiene las reglas de tablet, móvil y accesibilidad; se carga después de `styles.css` en las tres páginas.
- El chat se solicita únicamente al pulsar «Abrir chat» y se controla visualmente con un modal similar al calendario. El botón de cierre invoca `closeWidget()` cuando la API del proveedor lo expone.
