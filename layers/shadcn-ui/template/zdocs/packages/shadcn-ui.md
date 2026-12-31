# shadcn/ui & Accessible Component Primitives

Components in `src/components/ui/` are owned source code built on Tailwind CSS v4, `class-variance-authority`, and Radix UI primitives.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `cn("px-4 py-2", isActive && "bg-neutral-900", className)` | `` `px-4 ${className}` `` | `tailwind-merge` resolves conflicting utility classes deterministically |
| `export function Button({ ref, ...props }: ButtonProps)` | `React.forwardRef<HTMLButtonElement, ...>(...)` | React 19 passes `ref` directly as a prop without wrapper boilerplate |
| `bunx shadcn@latest add dialog` | Re-implementing keyboard focus traps by hand | Radix primitives handle ARIA roles, Escape handling, and focus restoration |
| Explicit `type="button"` default | Bare `<button>` inside forms | Prevents accidental form submissions |
