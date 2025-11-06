import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonsDemoComponent } from './components/buttons-demo/buttons-demo.component';
import { CardsDemoComponent } from './components/cards-demo/cards-demo.component';
import { FormsDemoComponent } from './components/forms-demo/forms-demo.component';
import { ModalsDemoComponent } from './components/modals-demo/modals-demo.component';
import { NavbarDemoComponent } from './components/navbar-demo/navbar-demo.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavbarDemoComponent,
    ButtonsDemoComponent,
    FormsDemoComponent,
    CardsDemoComponent,
    ModalsDemoComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-bootstrap-demo';
}
