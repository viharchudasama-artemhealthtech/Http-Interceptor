import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { StateService } from '../services/state.service';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const state = inject(StateService);
    state.update({ loading: true, error: null });

    return next(req).pipe(
        catchError((err) => {
            state.update({ loading: false, error: err.message });
            return throwError(() => err);
        })
    );
};
