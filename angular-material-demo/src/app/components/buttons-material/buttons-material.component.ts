import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-buttons-material',
  imports: [MatButtonModule, MatIconModule, MatButtonToggleModule],
  templateUrl: './buttons-material.component.html',
  styleUrl: './buttons-material.component.scss'
})
export class ButtonsMaterialComponent {

}
