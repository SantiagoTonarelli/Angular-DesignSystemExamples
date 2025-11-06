# Angular 19 + Bootstrap 5 - Guía de Componentes

Este proyecto demuestra la integración de Bootstrap 5 con Angular 19 y muestra ejemplos de los componentes más utilizados.

## 📋 Tabla de Contenidos

- [Instalación](#instalación)
- [Configuración](#configuración)
- [Componentes](#componentes)
  - [Botones](#botones)
  - [Formularios](#formularios)
  - [Cards (Tarjetas)](#cards-tarjetas)
  - [Navbar](#navbar)
  - [Modals y Alerts](#modals-y-alerts)

## 🚀 Instalación

### 1. Instalar Bootstrap y Popper.js

```bash
npm install bootstrap @popperjs/core
```

### 2. Configurar `angular.json`

Añadir Bootstrap CSS y JS en el archivo `angular.json`:

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.scss"
],
"scripts": [
  "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
]
```

### 3. Ejecutar el proyecto

```bash
ng serve
```

## ⚙️ Configuración

Bootstrap se importa globalmente a través de `angular.json`, por lo que todos los componentes de Bootstrap están disponibles sin necesidad de importaciones adicionales.

## 🧩 Componentes

### Botones

Los botones de Bootstrap ofrecen múltiples estilos y tamaños.

#### Uso básico

```html
<!-- Botones por color -->
<button type="button" class="btn btn-primary">Primary</button>
<button type="button" class="btn btn-secondary">Secondary</button>
<button type="button" class="btn btn-success">Success</button>
<button type="button" class="btn btn-danger">Danger</button>
<button type="button" class="btn btn-warning">Warning</button>
<button type="button" class="btn btn-info">Info</button>

<!-- Botones outline -->
<button type="button" class="btn btn-outline-primary">Primary</button>
<button type="button" class="btn btn-outline-secondary">Secondary</button>

<!-- Tamaños -->
<button type="button" class="btn btn-primary btn-lg">Large</button>
<button type="button" class="btn btn-primary">Default</button>
<button type="button" class="btn btn-primary btn-sm">Small</button>

<!-- Estados -->
<button type="button" class="btn btn-primary active">Active</button>
<button type="button" class="btn btn-primary" disabled>Disabled</button>

<!-- Grupo de botones -->
<div class="btn-group" role="group">
  <button type="button" class="btn btn-primary">Left</button>
  <button type="button" class="btn btn-primary">Middle</button>
  <button type="button" class="btn btn-primary">Right</button>
</div>
```

#### Clases principales

- `btn` - Clase base requerida
- `btn-{color}` - Botón con color de fondo
- `btn-outline-{color}` - Botón con borde
- `btn-lg` / `btn-sm` - Tamaños
- `active` - Estado activo
- `disabled` - Estado deshabilitado
- `btn-group` - Contenedor para agrupar botones

### Formularios

Bootstrap proporciona estilos consistentes para todos los elementos de formulario.

#### Inputs básicos

```html
<div class="mb-3">
  <label for="emailInput" class="form-label">Email address</label>
  <input type="email" class="form-control" id="emailInput" placeholder="name@example.com">
</div>

<div class="mb-3">
  <label for="passwordInput" class="form-label">Password</label>
  <input type="password" class="form-control" id="passwordInput">
</div>

<div class="mb-3">
  <label for="textareaInput" class="form-label">Message</label>
  <textarea class="form-control" id="textareaInput" rows="3"></textarea>
</div>
```

#### Select Dropdown

```html
<!-- Select simple -->
<select class="form-select" aria-label="Default select">
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>

<!-- Select múltiple -->
<select class="form-select" multiple>
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select>
```

#### Checkboxes y Radio Buttons

```html
<!-- Checkboxes -->
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="check1" checked>
  <label class="form-check-label" for="check1">
    Default checkbox
  </label>
</div>

<div class="form-check">
  <input class="form-check-input" type="checkbox" id="check2" disabled>
  <label class="form-check-label" for="check2">
    Disabled checkbox
  </label>
</div>

<!-- Radio Buttons -->
<div class="form-check">
  <input class="form-check-input" type="radio" name="radios" id="radio1" checked>
  <label class="form-check-label" for="radio1">
    Default radio
  </label>
</div>

<div class="form-check">
  <input class="form-check-input" type="radio" name="radios" id="radio2">
  <label class="form-check-label" for="radio2">
    Second radio
  </label>
</div>
```

#### Input Groups

```html
<div class="input-group">
  <span class="input-group-text">@</span>
  <input type="text" class="form-control" placeholder="Username">
</div>

<div class="input-group">
  <input type="text" class="form-control" placeholder="Recipient's username">
  <span class="input-group-text">@example.com</span>
</div>

<div class="input-group">
  <span class="input-group-text">$</span>
  <input type="text" class="form-control">
  <span class="input-group-text">.00</span>
</div>
```

#### Validación

```html
<div class="col-md-6">
  <label for="validInput" class="form-label">Valid input</label>
  <input type="text" class="form-control is-valid" id="validInput" required>
  <div class="valid-feedback">Looks good!</div>
</div>

<div class="col-md-6">
  <label for="invalidInput" class="form-label">Invalid input</label>
  <input type="text" class="form-control is-invalid" id="invalidInput" required>
  <div class="invalid-feedback">Please provide a valid input.</div>
</div>
```

#### Clases principales

- `form-label` - Etiqueta de formulario
- `form-control` - Input de texto
- `form-select` - Select dropdown
- `form-check` - Contenedor de checkbox/radio
- `form-check-input` - Input checkbox/radio
- `form-check-label` - Label de checkbox/radio
- `input-group` - Agrupar inputs con addons
- `is-valid` / `is-invalid` - Estados de validación
- `form-range` - Range slider
- `mb-3` - Margin bottom spacing

### Cards (Tarjetas)

Las cards son contenedores flexibles para mostrar contenido.

#### Card básica

```html
<div class="card">
  <div class="card-body">
    <h5 class="card-title">Card Title</h5>
    <h6 class="card-subtitle mb-2 text-muted">Card Subtitle</h6>
    <p class="card-text">Card content goes here.</p>
    <a href="#" class="card-link">Card link</a>
  </div>
</div>
```

#### Card con imagen

```html
<div class="card">
  <img src="image.jpg" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Card with Image</h5>
    <p class="card-text">Some quick example text.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
```

#### Card con header y lista

```html
<div class="card">
  <div class="card-header">
    Featured
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">An item</li>
    <li class="list-group-item">A second item</li>
    <li class="list-group-item">A third item</li>
  </ul>
</div>
```

#### Cards con colores

```html
<div class="card text-white bg-primary">
  <div class="card-body">
    <h5 class="card-title">Primary Card</h5>
    <p class="card-text">Card with primary background.</p>
  </div>
</div>

<div class="card text-white bg-success">
  <div class="card-body">
    <h5 class="card-title">Success Card</h5>
    <p class="card-text">Success background color.</p>
  </div>
</div>
```

#### Card Group

```html
<div class="card-group">
  <div class="card">
    <div class="card-body">
      <h5 class="card-title">Card 1</h5>
      <p class="card-text">Content here.</p>
    </div>
  </div>
  <div class="card">
    <div class="card-body">
      <h5 class="card-title">Card 2</h5>
      <p class="card-text">Content here.</p>
    </div>
  </div>
</div>
```

#### Clases principales

- `card` - Contenedor principal
- `card-body` - Cuerpo de la card
- `card-title` - Título
- `card-subtitle` - Subtítulo
- `card-text` - Texto del contenido
- `card-link` - Enlace
- `card-img-top` - Imagen superior
- `card-header` - Encabezado
- `card-footer` - Pie de página
- `bg-{color}` - Color de fondo
- `text-white` - Texto blanco
- `card-group` - Agrupar cards

### Navbar

El componente Navbar proporciona navegación responsive.

#### Navbar básica

```html
<nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Features</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Pricing</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
```

#### Navbar oscura

```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Dark Navbar</a>
    <!-- contenido... -->
  </div>
</nav>
```

#### Navbar con dropdown

```html
<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <div class="collapse navbar-collapse">
      <ul class="navbar-nav">
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
            Dropdown
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Action</a></li>
            <li><a class="dropdown-item" href="#">Another action</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item" href="#">Something else</a></li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</nav>
```

#### Navbar con búsqueda

```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <form class="d-flex">
      <input class="form-control me-2" type="search" placeholder="Search">
      <button class="btn btn-outline-success" type="submit">Search</button>
    </form>
  </div>
</nav>
```

#### Clases principales

- `navbar` - Contenedor principal
- `navbar-expand-{breakpoint}` - Responsive collapse
- `navbar-light` / `navbar-dark` - Esquema de colores
- `bg-{color}` - Color de fondo
- `navbar-brand` - Logo/marca
- `navbar-toggler` - Botón para mobile
- `navbar-nav` - Lista de navegación
- `nav-item` - Item de navegación
- `nav-link` - Enlace de navegación
- `dropdown` - Menú desplegable
- `container-fluid` - Ancho completo

### Modals y Alerts

Componentes para mostrar mensajes y ventanas emergentes.

#### Alerts

```html
<!-- Alerts básicos -->
<div class="alert alert-primary" role="alert">
  A simple primary alert—check it out!
</div>

<div class="alert alert-success" role="alert">
  A simple success alert!
</div>

<div class="alert alert-danger" role="alert">
  A simple danger alert!
</div>

<!-- Alert dismissible -->
<div class="alert alert-warning alert-dismissible fade show" role="alert">
  <strong>Warning!</strong> You can close this alert.
  <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
</div>
```

#### Modal

```html
<!-- Botón para abrir modal -->
<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
  Launch Modal
</button>

<!-- Modal -->
<div class="modal fade" id="exampleModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Modal Title</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">
        Modal content goes here.
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>
```

#### Badges

```html
<h5>Example heading <span class="badge bg-secondary">New</span></h5>

<button type="button" class="btn btn-primary">
  Notifications <span class="badge text-bg-secondary">4</span>
</button>

<span class="badge text-bg-primary">Primary</span>
<span class="badge text-bg-success">Success</span>
<span class="badge text-bg-danger">Danger</span>
```

#### Progress Bars

```html
<div class="progress">
  <div class="progress-bar" style="width: 25%">25%</div>
</div>

<div class="progress">
  <div class="progress-bar bg-success" style="width: 50%">50%</div>
</div>

<div class="progress">
  <div class="progress-bar progress-bar-striped progress-bar-animated" style="width: 100%">
    100%
  </div>
</div>
```

#### Spinners

```html
<!-- Spinner border -->
<div class="spinner-border text-primary" role="status">
  <span class="visually-hidden">Loading...</span>
</div>

<!-- Spinner grow -->
<div class="spinner-grow text-success" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
```

#### Toasts

```html
<div class="toast show" role="alert">
  <div class="toast-header">
    <strong class="me-auto">Bootstrap</strong>
    <small>11 mins ago</small>
    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
  </div>
  <div class="toast-body">
    Hello, world! This is a toast message.
  </div>
</div>
```

#### Clases principales

- `alert` - Contenedor de alerta
- `alert-{color}` - Color de la alerta
- `alert-dismissible` - Alerta cerrable
- `btn-close` - Botón de cerrar
- `modal` - Contenedor del modal
- `modal-dialog` - Diálogo del modal
- `modal-content` - Contenido del modal
- `modal-header` / `modal-body` / `modal-footer` - Secciones
- `badge` - Badge inline
- `progress` - Barra de progreso
- `spinner-border` / `spinner-grow` - Spinners de carga
- `toast` - Notificación toast

## 🎨 Sistema de Grid

Bootstrap usa un sistema de grid de 12 columnas:

```html
<div class="container">
  <div class="row">
    <div class="col-md-4">Columna 1</div>
    <div class="col-md-4">Columna 2</div>
    <div class="col-md-4">Columna 3</div>
  </div>
</div>
```

## 📱 Clases Utility

Bootstrap incluye muchas clases utility para spacing, colores, etc:

```html
<!-- Spacing -->
<div class="mt-3">Margin top</div>
<div class="mb-4">Margin bottom</div>
<div class="p-5">Padding all sides</div>

<!-- Display -->
<div class="d-flex">Flexbox</div>
<div class="d-none d-md-block">Responsive display</div>

<!-- Colors -->
<p class="text-primary">Primary text</p>
<div class="bg-success">Success background</div>
```

## 📚 Recursos

- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Bootstrap Examples](https://getbootstrap.com/docs/5.3/examples/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

## 🏃 Ejecutar el proyecto

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
ng serve

# Construir para producción
ng build
```

El proyecto estará disponible en `http://localhost:4200`
