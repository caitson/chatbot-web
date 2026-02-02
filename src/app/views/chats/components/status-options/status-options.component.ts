import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MaterialModule } from '../../../../core/material/material.module';

@Component({
  selector: 'app-status-options',
  standalone: true,
  imports: [MaterialModule, CommonModule],
  templateUrl: './status-options.component.html',
  styleUrl: './status-options.component.scss'
})
export class StatusOptionsComponent {

  @Input() currentStatus: 'online' | 'away' | 'busy' | 'offline' = 'online';
  @Output() statusSelected = new EventEmitter<'online' | 'away' | 'busy' | 'offline'>();

  statuses = [
    { id: 'online', label: 'Online', color: '#2ecc71' },
    { id: 'away', label: 'Away', color: '#f1c40f' },
    { id: 'busy', label: 'Busy', color: '#e74c3c' },
    { id: 'offline', label: 'Offline', color: '#95a5a6' }
  ];

}
