# Rust Backend Conventions

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| Return `Result<Json<T>, AppError>` from handlers | `.unwrap()` inside handlers | Prevents crashing worker tasks on bad requests |
| `tokio::task::spawn_blocking` for CPU/sync work | Blocking `std::fs` or heavy hashing on async workers | Avoids starving the Tokio executor |
| `app.oneshot(Request::...)` in tests | Binding live TCP ports in unit tests | Deterministic, parallel-safe test execution |
