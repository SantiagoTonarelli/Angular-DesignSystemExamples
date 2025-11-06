import { Component } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterOutlet } from '@angular/router';
import { ButtonsMaterialComponent } from './components/buttons-material/buttons-material.component';
import { CardsMaterialComponent } from './components/cards-material/cards-material.component';
import { DialogsMaterialComponent } from './components/dialogs-material/dialogs-material.component';
import { FormsMaterialComponent } from './components/forms-material/forms-material.component';
import { ToolbarMaterialComponent } from './components/toolbar-material/toolbar-material.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ToolbarMaterialComponent,
    ButtonsMaterialComponent,
    FormsMaterialComponent,
    CardsMaterialComponent,
    DialogsMaterialComponent,
    MatDividerModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatTooltipModule,
    MatBadgeModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-material-demo';
  drawerOpened = false;
}
