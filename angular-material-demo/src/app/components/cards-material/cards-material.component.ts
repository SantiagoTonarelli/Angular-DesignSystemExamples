import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-cards-material',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './cards-material.component.html',
  styleUrl: './cards-material.component.scss'
})
export class CardsMaterialComponent {

}
