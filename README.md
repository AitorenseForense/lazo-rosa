# lazo-rosa 🎀

Tema kawaii rosa y fucsia para la app de escritorio de Claude, hecho con el
sistema de mods soportado (`$.theme.set`). No modifica la app instalada: solo le
manda datos de tema. Inspirado en la estética kawaii; dibujo propio, sin logos
ni personajes de nadie.

## Qué cambia
- **Modo claro:** rosa algodón de azúcar (#FBE3EE / #FDEDF4 / #FFF6FA), texto vino #3B0E25.
- **Modo oscuro:** rosa muy oscuro para programar (#1A0A14 / #230F1C / #2C1424), texto #FFE9F3.
  Sigue el modo claro/oscuro que tengas elegido en la app.
- Acento fucsia: botones #E1007D con texto blanco (4.67:1), títulos en fucsia.
- Código: palabras clave fucsia, cadenas menta, variables ámbar, literales lavanda.
- Tus mensajes en burbuja rosa con un lacito fucsia en la esquina.
- Fondo con corazoncitos y puntos muy suaves en mosaico (vectorial, sin imágenes).

## Contraste (WCAG)
Texto principal ≥ 12:1 en todas las superficies; texto atenuado ≥ 6:1; títulos
6.8:1 (claro) y 8.6:1 (oscuro); burbuja ≥ 12:1.

## Instalación

En una sesión de Claude Code en una terminal:

```
/plugin install lazo-rosa --marketplace AitorenseForense/lazo-rosa
```

Desde una shell:

```bash
claude plugin install lazo-rosa --marketplace AitorenseForense/lazo-rosa
```

En la app de escritorio: pulsa + junto a la caja de escribir, luego Plugins,
Add marketplace con `AitorenseForense/lazo-rosa`, y después Add plugin.

## Desinstalar

```bash
claude plugin uninstall lazo-rosa
```

O desactívalo desde `/plugin`. La app vuelve a su tema por defecto.
