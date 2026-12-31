# Web eShok

Sitio promocional estático del ecosistema eShok. eShokFix es el producto principal y eShok Debloater es la segunda herramienta disponible para venta.

## Estructura editable

- `index.html`: contenido, texto, secciones y estructura visual.
- `styles.css`: tipografía, tamaños, colores, diseño adaptable y animaciones.
- `app.js`: menú móvil, tarjetas de licencia, precios con cambio automático de promoción, modales y enlaces.
- `site-config.js`: URLs directas de descarga y datos de contacto.
- `assets/eshokfix-app-icon.png`: icono oficial de eShokFix Mobile.

## Precios de eShokFix

Promoción de inicio de año: del 1 al 31 de enero de 2027.

| Licencia | Precio promocional | Precio regular |
|---|---:|---:|
| Mensual | $99/mes durante los primeros 3 meses | $120/mes desde el cuarto mes |
| Trimestral | $297 por 3 meses | $360 por 3 meses |
| Semestral | $594 por 6 meses | $720 por 6 meses |
| Anual | $1,000 por 12 meses | $1,440 por 12 meses |
| Fundador eShok permanente | $3,000, pago único | Cotización directa después de enero |

Los importes se expresan en pesos mexicanos. `app.js` calcula la fecha en la zona horaria America/Monterrey. Antes del 1 de enero muestra la promoción como próxima; del 1 al 31 de enero la muestra activa; desde el 1 de febrero muestra las tarifas regulares.

## Alojamiento desde eShok App Manager

El sitio se publica desde la PC donde corre eShok App Manager. El servicio mantiene un servidor estático independiente en el puerto TCP **8790**:

- App Manager API: `127.0.0.1:8787` (privada).
- Gateway restringido: `127.0.0.1:8788`.
- Sitio promocional: `http://localhost:8790/` o `http://IP-DE-LA-PC:8790/` desde la red local.

Para desplegar la última versión de este repositorio en la PC servidor, abre PowerShell como administrador dentro del repositorio local de eShok App Manager y ejecuta:

```powershell
.\scripts\actualizar_web_eshok.ps1
```

El actualizador normal de App Manager también descarga y publica el sitio. El despliegue conserva la carpeta `website\downloads` aunque actualices los archivos de la página.

## Descargas directas

Los botones usan rutas directas del mismo servidor, configuradas en `site-config.js`:

- `/downloads/eShokFix.apk`
- `/downloads/eShokDebloater.exe`

App Manager sincroniza el APK estable firmado de eShokFix durante el despliegue cuando el entorno tiene disponible su token de lectura; lo guarda como `DataDirectory\website\downloads\eShokFix.apk`. Para Debloater, copia el instalador oficial en:

```text
<DataDirectory>\website\downloads\eShokDebloater.exe
```

App Manager entrega ambos archivos directamente desde el puerto 8790. La página no envía al comprador a una lista de publicaciones, página de releases ni redirección de GitHub. Si alguno de los archivos todavía no existe, su botón queda desactivado y explica que falta publicar el instalador.

El firewall permite el puerto 8790 únicamente desde la subred local (`LocalSubnet`), independientemente del perfil de red. Esta configuración da acceso a los equipos de la misma LAN; para acceso público desde Internet se configura después un dominio/proxy/túnel hacia el puerto 8790. Los puertos administrativos 8787 y 8788 no se deben publicar.

## Ejecutar localmente

Abre `index.html` o ejecuta desde esta carpeta:

```bash
python -m http.server 8080
```

Abre `http://localhost:8080`.
