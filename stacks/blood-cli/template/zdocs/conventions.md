# Blood v0.0.24 Conventions

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `pub fn` / `priv fn` | Bare declarations | Explicit module API boundaries |
| `let i: u64 = 0` | `let mut` | Blood local bindings are reassignable without `mut` |
| `std.os.args()[0]` for first arg | `std.os.args()[1]` | Blood strips program name automatically |
| `fn f() -> U needs { ... } fails { ... }` | `needs`/`fails` before `-> U` | Valid Blood `v0.0.24` signature syntax |
| `blood test && blood check && blood lint` | Skipping `check`/`lint` | Verifies untested entrypoints and lint hygiene |
