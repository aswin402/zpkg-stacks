# Git & Secrets Hygiene

Standard repository hygiene applied by `layers/git-hygiene`.

## Rules

| Write | Not | Why |
| :--- | :--- | :--- |
| `.env.example` with empty or placeholder values | Committing `.env` with credentials | Prevents secret leaks into Git history |
| LF line endings (`end_of_line = lf`) | Mixed CRLF/LF diffs | Keeps 3-way `zpkg update` merges clean |
| Resolve and delete `*.zpkg.rej` files | Committing `.zpkg.rej` conflict artifacts | Ensures upstream template drift is fully reconciled |
