import { Component, EventEmitter, Output } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-toolbar-material',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, MatTooltipModule, MatBadgeModule],
  templateUrl: './toolbar-material.component.html',
  styleUrl: './toolbar-material.component.scss'
})
export class ToolbarMaterialComponent {
  @Output() menuClick = new EventEmitter<void>();

  onMenuClick() {
    this.menuClick.emit();
  }
}
