import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from './services/state.service';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  title = 'HttpInterceptor';

  private dataService = inject(DataService);
  state$ = inject(StateService).state$;
  users: any[] = [];

  loadData() {
    this.dataService.getData().subscribe(data => this.users = data);
  }

  triggerError() {
    this.users = [];
    this.dataService.getError().subscribe();
  }
}
