export default function HomeHero() {
  return (
    <header
      className="h-[30vh] lg:h-[50vh] relative overflow-hidden pt-20">
      <div className="absolute left-0 right-0 top-0 bottom-0 z-0">
        <div className="h-56 w-150 rounded-full bg-violet-400/30 dark:bg-violet-400/10 blur-3xl absolute left-0 top-0"></div>
        <div className="h-70 w-70 rounded-full bg-sky-400/30 dark:bg-sky-400/10 blur-2xl absolute right-0 top-0"></div>
      </div>
      <div className="container mx-auto flex items-center justify-center h-full relative z-10">
        <div className="max-w-4xl text-center font-semibold">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
            The launchpad where <span className="uppercase font-black bg-linear-to-r from-violet-600 via-sky-500 to-violet-300 bg-clip-text text-transparent">reputation</span> is the ticket.
          </h1>
        </div>
      </div>
    </header>
  )
}
