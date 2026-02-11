# Angular Interceptors & State Management (Simplified)

This project demonstrates how to handle global concerns like **Loading States** and **Error Handling** using Angular's Interceptors and RxJS-based State Management.

## Core Concepts

### 1. Shared State Service (`state.service.ts`)
We use a `BehaviorSubject` to create a "Single Source of Truth."
- **Why?** It stores the current value and emits it whenever it changes.
- **State**: Contains `loading` (boolean) and `error` (string).
- **Update**: A simple `update()` method merges changes into the current state.

### 2. HTTP Interceptor (`error.interceptor.ts`)
A functional interceptor that sits between your app and the internet.
- **Monitoring**: It automatically catches every HTTP request.
- **Loading**: It sets `loading: true` as soon as a request starts.
- **Errors**: If a request fails (e.g., 404), it updates the `error` state globally.

### 3. RxJS Patterns (`data.service.ts`)
We use RxJS operators to handle the data flow:
- **`pipe()`**: Chains multiple operations together.
- **`finalize()`**: Ensures that `loading` is set back to `false` whether the request succeeds OR fails.

---

## Project Flow (Step-by-Step)

Here is exactly what happens when you interact with the app:

1.  **User Action**: You click a button (e.g., "Fetch Data").
2.  **Service Call**: `AppComponent` calls `DataService.getData()`.
3.  **Interceptor Interruption**: Before the request leaves, the `errorInterceptor` triggers `state.update({ loading: true })`.
4.  **UI Update**: The UI (using the `async` pipe) sees `loading: true` and shows "Loading...".
5.  **Response comes back**:
    - **Success Case**: Data returns. `AppComponent` receives it and shows the list. `finalize()` sets `loading: false`.
    - **Error Case**: The API returns an error. The **Interceptor** catches it, updates the state with the error message, and `finalize()` sets `loading: false`.
6.  **UI Update**: The UI automatically hides the loader and shows either the data or the red error message.

---

## Files to Review

1.  [`src/app/services/state.service.ts`](src/app/services/state.service.ts): The "Brain" (stores the app status).
2.  [`src/app/interceptors/error.interceptor.ts`](src/app/interceptors/error.interceptor.ts): The "Security Guard" (watches every request).
3.  [`src/app/services/data.service.ts`](src/app/services/data.service.ts): The "Messenger" (fetches the data).
4.  [`src/app/app.component.ts`](src/app/app.component.ts): The "Controller" (connects everything).

## How to run
1. Run `npm install`
2. Run `npm start`
3. Open `http://localhost:4200`
