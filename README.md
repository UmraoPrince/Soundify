# Technology Stack

This project uses the following technologies:

* Vite
* TypeScript
* React
* shadcn-ui
* Tailwind CSS

# Development Process

1. Review the user's requirements and customize the theme styles in:

   * `src/index.css`
   * `tailwind.config.ts`

2. Identify and plan all pages required for the application.

3. Create a folder for each page inside the `pages` directory and add an `Index.tsx` file as the page entry point.

4. Configure routing in `App.tsx` by importing all page entry files and setting up the routes.

5. If a page is simple, implement all functionality directly within its `Index.tsx` file.

6. If a page is complex, organize it using the following structure:

   * `Index.tsx` (Main page entry)
   * `components/` (Reusable UI components)
   * `hooks/` (Custom React hooks)
   * `stores/` (Zustand stores for complex state management and communication)

7. After implementation:

   * Install dependencies using `pnpm install`
   * Run lint checks using `npm run lint`
   * Run strict TypeScript validation using:
     `npx tsc --noEmit -p tsconfig.app.json --strict`
   * Fix all errors and warnings before completing the task.

# Backend API Integration

* When adding a new API or integrating with Supabase:

  * Create a corresponding API file inside `src/api`
  * Export the required data types
  * Follow the structure used in `src/demo.ts`

* While working with Supabase:

  * Strictly follow the defined TypeScript data types
  * Avoid modifying existing types whenever possible
  * If changes are necessary, review and update all files that depend on those types

# Important Guideline

Always maintain strict type safety and ensure frontend implementations remain fully aligned with backend data structures to improve maintainability and reduce bugs.
