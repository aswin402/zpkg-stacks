# Flutter & Dart Conventions

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `NotifierProvider` / `AsyncNotifierProvider` (Riverpod 3) | Legacy `StateProvider` / `ChangeNotifier` | Modern Riverpod 3 type-safe API |
| `String.fromEnvironment('API_BASE_URL')` | Hardcoded backend URLs in source | Clean dev/staging/prod builds |
| `appLogger.d(...)` / `appLogger.e(...)` | Raw `print()` statements | Enforced by `avoid_print` lint rule |
