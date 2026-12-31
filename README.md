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

## Configurar descargas directas

Edita `site-config.js`:

```js
window.ESHOK_SITE_CONFIG = {
  downloadUrl: 'https://TU-DOMINIO-ESHOK/descargas/eShokFix.apk',
  debloaterUrl: 'https://TU-DOMINIO-ESHOK/descargas/eShokDebloater.exe',
  whatsappNumber: '52XXXXXXXXXX',
  contactEmail: 'ventas@tudominio.com'
};
```

Las URLs de descarga deben ser enlaces directos a los archivos, alojados en el dominio/infraestructura oficial de eShok. No apuntar a páginas de releases de GitHub ni a enlaces que redirijan a ellas. Mientras el URL esté vacío, la descarga queda desactivada y el sitio lo indica al visitante. No se ha inventado una dirección de descarga porque el alojamiento final debe ser proporcionado por eShok.

## Ejecutar localmente

Abre `index.html` o ejecuta desde esta carpeta:

```bash
python -m http.server 8080
```

Abre `http://localhost:8080`.
