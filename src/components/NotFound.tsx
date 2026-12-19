import { Home, FolderCode } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-600/15 blur-[130px]"
      />
      <p className="relative font-display text-[7rem] font-bold leading-none sm:text-[10rem]">
        <span className="text-gradient">404</span>
      </p>
      <h1 className="relative mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
        This page drifted off the grid
      </h1>
      <p className="relative mt-4 max-w-md text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
        somewhere familiar.
      </p>
      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
        <a href="#home" className="btn-primary">
          <Home size={18} />
          Back home
        </a>
        <a href="#projects" className="btn-ghost">
          <FolderCode size={18} />
          View projects
        </a>
      </div>
    </div>
  )
}
