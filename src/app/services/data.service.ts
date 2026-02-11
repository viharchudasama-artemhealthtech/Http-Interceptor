import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StateService } from './state.service';
import { finalize } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {
    private http = inject(HttpClient);
    private state = inject(StateService);
    private url = 'https://jsonplaceholder.typicode.com/users';

    getData() {
        this.state.update({ loading: true, error: null });
        return this.http.get<any[]>(this.url).pipe(
            finalize(() => this.state.update({ loading: false }))
        );
    }

    getError() {
        this.state.update({ loading: true, error: null });
        return this.http.get('https://jsonplaceholder.typicode.com/error').pipe(
            finalize(() => this.state.update({ loading: false }))
        );
    }
}
