import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface AppState {
    loading: boolean;
    error: string | null;
}

@Injectable({ providedIn: 'root' })
export class StateService {
    private state = new BehaviorSubject<AppState>({ loading: false, error: null });
    state$ = this.state.asObservable();

    update(newState: Partial<AppState>) {
        this.state.next({ ...this.state.value, ...newState });
    }
}
