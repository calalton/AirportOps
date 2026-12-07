import { Logo } from "../components/atoms/Logo";
import { FlightBoard } from "./FlightBoard";

export default function Home() {
  return (
    <div className="min-h-dvh bg-neutral-100 scheme-light dark:bg-ink-strong dark:scheme-dark">
      <main className="relative mx-auto w-full max-w-7xl px-4 pb-8 pt-28 sm:px-8">
        <h1 className="absolute left-4 top-5 sm:left-8">
          <Logo variant="light" size="sm" priority className="dark:hidden" />
          <Logo
            variant="dark"
            size="sm"
            priority
            className="hidden dark:block"
          />
        </h1>
        <FlightBoard />
      </main>
    </div>
  );
}
