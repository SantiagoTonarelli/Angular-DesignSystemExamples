# Angular 19 + Material UI - Guía de Componentes

Este proyecto demuestra la integración de Angular Material con Angular 19 y muestra ejemplos de los componentes más utilizados.

## 📋 Tabla de Contenidos

- [Instalación](#instalación)
- [Configuración](#configuración)
- [Componentes](#componentes)
  - [Botones](#botones)
  - [Formularios](#formularios)
  - [Cards (Tarjetas)](#cards-tarjetas)
  - [Toolbar](#toolbar)
  - [Dialogs y Snackbars](#dialogs-y-snackbars)

## 🚀 Instalación

### 1. Instalar Angular Material

```bash
ng add @angular/material
```

Durante la instalación, se te preguntará:
- **Tema predefinido**: Elige el tema que prefieras (Indigo/Pink, Purple/Green, etc.)
- **Tipografía global**: Sí (recomendado)
- **Animaciones del navegador**: Sí (recomendado)

### 2. Ejecutar el proyecto

```bash
ng serve
```

## ⚙️ Configuración

Angular Material se configura automáticamente al usar `ng add @angular/material`. Los módulos de Material se importan individualmente en cada componente.

### Importación de módulos

```typescript
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-example',
  imports: [MatButtonModule, MatInputModule],
  // ...
})
```

## 🧩 Componentes

### Botones

Angular Material ofrece varios tipos de botones con diferentes elevaciones y estilos.

#### Importar módulos

```typescript
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
```

#### Tipos de botones

```html
<!-- Basic Button -->
<button mat-button>Basic</button>
<button mat-button color="primary">Primary</button>
<button mat-button color="accent">Accent</button>
<button mat-button color="warn">Warn</button>

<!-- Raised Button (con elevación) -->
<button mat-raised-button>Basic</button>
<button mat-raised-button color="primary">Primary</button>
<button mat-raised-button color="accent">Accent</button>
<button mat-raised-button color="warn">Warn</button>

<!-- Flat Button (sin elevación, con fondo de color) -->
<button mat-flat-button color="primary">Flat Button</button>

<!-- Stroked Button (con borde) -->
<button mat-stroked-button>Stroked</button>
<button mat-stroked-button color="primary">Primary</button>

<!-- Icon Button -->
<button mat-icon-button>
  <mat-icon>home</mat-icon>
</button>
<button mat-icon-button color="primary">
  <mat-icon>favorite</mat-icon>
</button>

<!-- FAB (Floating Action Button) -->
<button mat-fab>
  <mat-icon>add</mat-icon>
</button>
<button mat-fab color="primary">
  <mat-icon>edit</mat-icon>
</button>

<!-- Mini FAB -->
<button mat-mini-fab>
  <mat-icon>add</mat-icon>
</button>
<button mat-mini-fab color="accent">
  <mat-icon>favorite</mat-icon>
</button>

<!-- Botón con icono -->
<button mat-raised-button color="primary">
  <mat-icon>cloud_upload</mat-icon>
  Upload
</button>
```

#### Button Toggle

```html
<mat-button-toggle-group>
  <mat-button-toggle value="left">Left</mat-button-toggle>
  <mat-button-toggle value="center">Center</mat-button-toggle>
  <mat-button-toggle value="right">Right</mat-button-toggle>
</mat-button-toggle-group>
```

#### Directivas principales

- `mat-button` - Botón básico sin elevación
- `mat-raised-button` - Botón con elevación
- `mat-flat-button` - Botón sin elevación con fondo
- `mat-stroked-button` - Botón con borde
- `mat-icon-button` - Botón circular para iconos
- `mat-fab` - Floating Action Button
- `mat-mini-fab` - FAB más pequeño
- `color="primary|accent|warn"` - Colores temáticos
- `disabled` - Deshabilitar botón

### Formularios

Angular Material proporciona componentes de formulario elegantes y accesibles.

#### Importar módulos

```typescript
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule } from '@angular/forms';
```

#### Input Fields

```html
<!-- Fill appearance -->
<mat-form-field appearance="fill">
  <mat-label>Fill appearance</mat-label>
  <input matInput placeholder="Placeholder">
</mat-form-field>

<!-- Outline appearance -->
<mat-form-field appearance="outline">
  <mat-label>Outline appearance</mat-label>
  <input matInput placeholder="Placeholder">
</mat-form-field>

<!-- Con hint -->
<mat-form-field appearance="outline">
  <mat-label>Email</mat-label>
  <input matInput type="email" placeholder="Enter your email">
  <mat-hint>We'll never share your email</mat-hint>
</mat-form-field>

<!-- Textarea -->
<mat-form-field appearance="outline">
  <mat-label>Message</mat-label>
  <textarea matInput rows="4" placeholder="Your message"></textarea>
</mat-form-field>
```

#### Select Dropdown

```typescript
// En el componente TypeScript
foods = [
  {value: 'steak-0', viewValue: 'Steak'},
  {value: 'pizza-1', viewValue: 'Pizza'},
  {value: 'tacos-2', viewValue: 'Tacos'},
];
```

```html
<!-- Select simple -->
<mat-form-field appearance="fill">
  <mat-label>Favorite food</mat-label>
  <mat-select [(value)]="selectedValue">
    @for (food of foods; track food.value) {
      <mat-option [value]="food.value">{{food.viewValue}}</mat-option>
    }
  </mat-select>
</mat-form-field>

<!-- Select múltiple -->
<mat-form-field appearance="outline">
  <mat-label>Multiple selection</mat-label>
  <mat-select multiple>
    @for (food of foods; track food.value) {
      <mat-option [value]="food.value">{{food.viewValue}}</mat-option>
    }
  </mat-select>
</mat-form-field>
```

#### Checkboxes

```html
<mat-checkbox>Check me!</mat-checkbox>
<mat-checkbox checked>Checked</mat-checkbox>
<mat-checkbox disabled>Disabled</mat-checkbox>
<mat-checkbox color="primary">Primary color</mat-checkbox>
<mat-checkbox color="accent">Accent color</mat-checkbox>
<mat-checkbox color="warn">Warn color</mat-checkbox>
```

#### Radio Buttons

```html
<mat-radio-group>
  <mat-radio-button value="1">Option 1</mat-radio-button>
  <mat-radio-button value="2">Option 2</mat-radio-button>
  <mat-radio-button value="3">Option 3</mat-radio-button>
  <mat-radio-button value="4" disabled>Disabled</mat-radio-button>
</mat-radio-group>

<!-- Con colores -->
<mat-radio-group>
  <mat-radio-button value="a" color="primary">Primary</mat-radio-button>
  <mat-radio-button value="b" color="accent">Accent</mat-radio-button>
  <mat-radio-button value="c" color="warn">Warn</mat-radio-button>
</mat-radio-group>
```

#### Slide Toggle

```html
<mat-slide-toggle>Slide me!</mat-slide-toggle>
<mat-slide-toggle [(ngModel)]="checked">Checked: {{checked}}</mat-slide-toggle>
<mat-slide-toggle disabled>Disabled</mat-slide-toggle>
<mat-slide-toggle color="primary">Primary color</mat-slide-toggle>
<mat-slide-toggle color="accent">Accent color</mat-slide-toggle>
```

#### Slider

```html
<mat-slider min="0" max="100" step="1">
  <input matSliderThumb>
</mat-slider>

<mat-slider min="0" max="100" step="5" color="accent">
  <input matSliderThumb>
</mat-slider>

<mat-slider min="0" max="100" disabled>
  <input matSliderThumb>
</mat-slider>
```

#### Date Picker

```html
<mat-form-field appearance="fill">
  <mat-label>Choose a date</mat-label>
  <input matInput [matDatepicker]="picker">
  <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>
  <mat-datepicker #picker></mat-datepicker>
</mat-form-field>
```

#### Componentes principales

- `mat-form-field` - Contenedor de campo de formulario
- `mat-label` - Etiqueta del campo
- `matInput` - Directiva para inputs
- `mat-hint` - Texto de ayuda
- `mat-error` - Mensaje de error
- `mat-select` - Dropdown select
- `mat-option` - Opción de select
- `mat-checkbox` - Checkbox
- `mat-radio-group` / `mat-radio-button` - Radio buttons
- `mat-slide-toggle` - Switch toggle
- `mat-slider` - Range slider
- `mat-datepicker` - Selector de fecha
- `appearance="fill|outline|legacy"` - Apariencia del campo

### Cards (Tarjetas)

Las Material Cards son contenedores de contenido elevados con bordes y sombras.

#### Importar módulos

```typescript
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
```

#### Card básica

```html
<mat-card>
  <mat-card-header>
    <mat-card-title>Card Title</mat-card-title>
    <mat-card-subtitle>Card Subtitle</mat-card-subtitle>
  </mat-card-header>
  <mat-card-content>
    <p>This is the main content of the card.</p>
  </mat-card-content>
  <mat-card-actions>
    <button mat-button>LIKE</button>
    <button mat-button>SHARE</button>
  </mat-card-actions>
</mat-card>
```

#### Card con imagen

```html
<mat-card>
  <img mat-card-image src="image.jpg" alt="Photo">
  <mat-card-content>
    <mat-card-title>Photo Title</mat-card-title>
    <p>Description of the photo</p>
  </mat-card-content>
  <mat-card-actions>
    <button mat-button>LIKE</button>
    <button mat-button>SHARE</button>
  </mat-card-actions>
</mat-card>
```

#### Card con avatar

```html
<mat-card>
  <mat-card-header>
    <div mat-card-avatar class="example-header-image"></div>
    <mat-card-title>User Name</mat-card-title>
    <mat-card-subtitle>User Title</mat-card-subtitle>
  </mat-card-header>
  <mat-card-content>
    <p>Card content goes here.</p>
  </mat-card-content>
</mat-card>
```

#### Card elevada

```html
<mat-card appearance="raised">
  <mat-card-content>
    <p>Raised card with elevation</p>
  </mat-card-content>
</mat-card>
```

#### Componentes principales

- `mat-card` - Contenedor principal
- `mat-card-header` - Encabezado
- `mat-card-title` - Título
- `mat-card-subtitle` - Subtítulo
- `mat-card-content` - Contenido
- `mat-card-actions` - Acciones/botones
- `mat-card-footer` - Pie de card
- `mat-card-image` - Imagen de card
- `mat-card-avatar` - Avatar en header
- `appearance="raised|outlined"` - Apariencia de la card

### Toolbar

El componente Toolbar proporciona una barra de herramientas consistente.

#### Importar módulos

```typescript
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
```

#### Toolbar básica

```html
<mat-toolbar>
  <span>My Application</span>
</mat-toolbar>
```

#### Toolbar con color

```html
<mat-toolbar color="primary">
  <span>Primary Toolbar</span>
</mat-toolbar>

<mat-toolbar color="accent">
  <span>Accent Toolbar</span>
</mat-toolbar>

<mat-toolbar color="warn">
  <span>Warn Toolbar</span>
</mat-toolbar>
```

#### Toolbar con menú

```html
<mat-toolbar color="primary">
  <button mat-icon-button>
    <mat-icon>menu</mat-icon>
  </button>
  <span>My App</span>
  <span class="spacer"></span>
  <button mat-icon-button>
    <mat-icon>favorite</mat-icon>
  </button>
  <button mat-icon-button>
    <mat-icon>share</mat-icon>
  </button>
</mat-toolbar>

<!-- CSS para spacer -->
<style>
.spacer {
  flex: 1 1 auto;
}
</style>
```

#### Toolbar con filas múltiples

```html
<mat-toolbar color="primary">
  <mat-toolbar-row>
    <span>First Row</span>
  </mat-toolbar-row>
  <mat-toolbar-row>
    <span>Second Row</span>
  </mat-toolbar-row>
</mat-toolbar>
```

#### Componentes principales

- `mat-toolbar` - Contenedor de toolbar
- `mat-toolbar-row` - Fila de toolbar
- `color="primary|accent|warn"` - Color de la toolbar

### Dialogs y Snackbars

Componentes para mostrar mensajes y diálogos modales.

#### Importar módulos

```typescript
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
```

#### Dialog básico

```typescript
// En el componente TypeScript
import { MatDialog } from '@angular/material/dialog';

constructor(public dialog: MatDialog) {}

openDialog() {
  const dialogRef = this.dialog.open(DialogContentComponent);
  
  dialogRef.afterClosed().subscribe(result => {
    console.log(`Dialog result: ${result}`);
  });
}

// Componente del diálogo
@Component({
  selector: 'dialog-content',
  template: `
    <h2 mat-dialog-title>Dialog Title</h2>
    <mat-dialog-content>
      <p>This is dialog content</p>
    </mat-dialog-content>
    <mat-dialog-actions>
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-button [mat-dialog-close]="true" cdkFocusInitial>Ok</button>
    </mat-dialog-actions>
  `,
})
export class DialogContentComponent {}
```

```html
<!-- Botón para abrir el diálogo -->
<button mat-raised-button (click)="openDialog()">Open Dialog</button>
```

#### Snackbar

```typescript
// En el componente TypeScript
import { MatSnackBar } from '@angular/material/snack-bar';

constructor(private snackBar: MatSnackBar) {}

openSnackBar(message: string, action: string) {
  this.snackBar.open(message, action, {
    duration: 3000,
  });
}
```

```html
<button mat-raised-button (click)="openSnackBar('Message sent!', 'OK')">
  Show Snackbar
</button>
```

#### Progress Spinner

```html
<!-- Spinner circular -->
<mat-spinner></mat-spinner>

<!-- Spinner con color -->
<mat-spinner color="accent"></mat-spinner>

<!-- Spinner con diámetro personalizado -->
<mat-spinner diameter="50"></mat-spinner>

<!-- Progress spinner determinado -->
<mat-spinner mode="determinate" [value]="40"></mat-spinner>
```

#### Progress Bar

```html
<!-- Indeterminada -->
<mat-progress-bar mode="indeterminate"></mat-progress-bar>

<!-- Determinada -->
<mat-progress-bar mode="determinate" [value]="40"></mat-progress-bar>

<!-- Buffer -->
<mat-progress-bar mode="buffer" [value]="60" [bufferValue]="80"></mat-progress-bar>

<!-- Con color -->
<mat-progress-bar mode="determinate" [value]="60" color="accent"></mat-progress-bar>
```

#### Badges

```html
<button mat-icon-button matBadge="8" matBadgeColor="warn">
  <mat-icon>notifications</mat-icon>
</button>

<button mat-icon-button matBadge="15" matBadgeColor="accent">
  <mat-icon>email</mat-icon>
</button>

<button mat-icon-button matBadge="!" matBadgeColor="warn" matBadgeSize="small">
  <mat-icon>home</mat-icon>
</button>
```

#### Chips

```html
<mat-chip-set>
  <mat-chip>One</mat-chip>
  <mat-chip>Two</mat-chip>
  <mat-chip>Three</mat-chip>
</mat-chip-set>

<!-- Chips con colores -->
<mat-chip-set>
  <mat-chip color="primary" highlighted>Primary</mat-chip>
  <mat-chip color="accent" highlighted>Accent</mat-chip>
  <mat-chip color="warn" highlighted>Warn</mat-chip>
</mat-chip-set>

<!-- Chips removibles -->
<mat-chip-set>
  <mat-chip>
    Chip 1
    <button matChipRemove>
      <mat-icon>cancel</mat-icon>
    </button>
  </mat-chip>
</mat-chip-set>
```

#### Componentes principales

- `MatDialog` - Servicio para diálogos
- `mat-dialog-title` - Título del diálogo
- `mat-dialog-content` - Contenido del diálogo
- `mat-dialog-actions` - Acciones del diálogo
- `mat-dialog-close` - Directiva para cerrar
- `MatSnackBar` - Servicio para snackbars
- `mat-spinner` / `mat-progress-spinner` - Spinner de carga
- `mat-progress-bar` - Barra de progreso
- `matBadge` - Badge/contador
- `mat-chip` - Chip/etiqueta

## 🎨 Temas

Angular Material usa un sistema de temas basado en paletas de colores.

### Colores disponibles

- `primary` - Color principal de la aplicación
- `accent` - Color de acento
- `warn` - Color de advertencia

### Personalizar tema

Edita `src/styles.scss`:

```scss
@use '@angular/material' as mat;

$my-primary: mat.define-palette(mat.$indigo-palette);
$my-accent: mat.define-palette(mat.$pink-palette, A200, A100, A400);
$my-warn: mat.define-palette(mat.$red-palette);

$my-theme: mat.define-light-theme((
  color: (
    primary: $my-primary,
    accent: $my-accent,
    warn: $my-warn,
  )
));

@include mat.all-component-themes($my-theme);
```

## 📚 Recursos

- [Angular Material Documentation](https://material.angular.io/)
- [Material Design Guidelines](https://material.io/design)
- [Material Icons](https://fonts.google.com/icons)
- [Angular Material GitHub](https://github.com/angular/components)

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
