# Liquid Glass (código de terceros)

Archivos copiados sin cambios de https://github.com/bilalgursen/liquid-glass
(licencia MIT, ver `LICENSE`): `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx`,
`glass-lens.tsx` y `glass-card.tsx`. No necesitan dependencias de npm.

El portafolio los usa a través de `components/Glass.tsx`, que:
- los carga después de la primera pintura (no retrasan la carga de la página);
- no los usa si el visitante pidió reducir la transparencia o aumentar el contraste;
- deja el estilo CSS normal si el navegador no tiene WebGL2.
