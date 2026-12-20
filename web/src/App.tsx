
import { ThemeToggle } from './features/theme/ThemeToggle';

/**
 * Temporary application screen for testing Redux theme switching.
 * We will replace this with the actual Help Center layout later.
 */
function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          TensorPass Help Center
        </h1>

        <p className="text-slate-600 dark:text-slate-400">
          Test your light and dark themes.
        </p>

        <ThemeToggle />
      </div>
    </main>
  );
}

export default App;
