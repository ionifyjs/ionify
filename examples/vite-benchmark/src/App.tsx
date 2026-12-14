import { Suspense } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router";
import { routes } from "./routes";

export function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <nav className="w-48 shrink-0 space-y-1 bg-slate-900 p-3 text-sm text-slate-100">
          {routes.map((r) => (
            <Link key={r.path} to={`/${r.path}`} className="block rounded px-2 py-1 hover:bg-slate-700">
              {r.path}
            </Link>
          ))}
        </nav>
        <main className="flex-1 bg-slate-50 p-4">
          <h1 id="app-title" className="mb-4 text-xl font-bold">Ionify / Vite bench</h1>
          <Suspense fallback={<p>Loading…</p>}>
            <Routes>
              <Route index element={<p>Pick a feature.</p>} />
              {routes.map((r) => (
                <Route key={r.path} path={r.path} element={<r.Component />} />
              ))}
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}
