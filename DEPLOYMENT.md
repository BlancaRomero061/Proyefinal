# Cómo subir el proyecto a GitHub Pages

## Pasos para desplegar tu proyecto React en GitHub Pages

### 1. Instalar dependencias
Primero, instala la dependencia `gh-pages` que ya está configurada en el package.json:

```bash
npm install
```

### 2. Crear repositorio en GitHub
1. Ve a [GitHub.com](https://github.com)
2. Crea un nuevo repositorio llamado `Proyefinal` (o el nombre que prefieras)
3. **NO** inicialices el repositorio con README, .gitignore o licencia

### 3. Inicializar Git en tu proyecto local
Abre PowerShell en la carpeta `ProyectoFinal` y ejecuta:

```bash
git init
git add .
git commit -m "Primer commit - Proyecto Gorditas Eloisa"
```

### 4. Conectar con el repositorio remoto
```bash
git remote add origin https://github.com/BlancaRomero061/Proyefinal.git
git branch -M main
git push -u origin main
```

### 5. Configurar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Ve a **Settings** (Configuración)
3. En el menú lateral, busca **Pages**
4. En **Source**, selecciona **Deploy from a branch**
5. En **Branch**, selecciona **gh-pages** y **/(root)**
6. Haz clic en **Save**

### 6. Desplegar el proyecto
Ejecuta el comando de deploy:

```bash
npm run deploy
```

### 7. Verificar el despliegue
- Ve a la URL configurada: `https://BlancaRomero061.github.io/Proyefinal`
- El sitio debería estar disponible en unos minutos

## Notas importantes:

- El `homepage` ya está configurado en `package.json`
- Los scripts `predeploy` y `deploy` ya están configurados
- Cada vez que hagas cambios, ejecuta `npm run deploy` para actualizar el sitio
- Asegúrate de que tu repositorio sea público para usar GitHub Pages gratis

## Solución de problemas comunes:

1. **Error 404**: Verifica que el nombre del repositorio coincida con el `homepage` en package.json
2. **Página en blanco**: Asegúrate de que React Router esté configurado para GitHub Pages (HashRouter)
3. **Imágenes no cargan**: Verifica que las rutas de las imágenes sean relativas

## Actualizaciones futuras:
Para actualizar el sitio después de hacer cambios:

```bash
git add .
git commit -m "Descripción de los cambios"
git push origin main
npm run deploy
```
