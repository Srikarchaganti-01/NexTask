import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-black">
      <nav className="flex items-center justify-between px-5 py-5 sm:px-6 sm:py-6 lg:px-12">
        <Link to="/" className="text-xl font-semibold tracking-tight">
          NexTask
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/login"
            className="rounded-xl px-3 py-2 text-xs font-medium transition shadow-xl sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="rounded-xl bg-black/85 px-3 py-2 text-xs font-medium text-white transition hover:bg-black/80 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Get started
          </Link>
        </div>
      </nav>

      <main className="px-5 pt-12 sm:px-6 sm:pt-10 lg:px-12 lg:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.25em] text-black/40 sm:text-sm sm:tracking-[0.3em]">
              Simple task management
            </p>

            <h1 className="mt-6 text-5xl font-medium leading-none tracking-[-0.04em] sm:mt-7 sm:text-7xl sm:leading-[0.95] lg:text-8xl">
              Your work.
              <br />
              <span className="text-black/30">Under control.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-6 text-black/50 sm:mt-8 sm:text-base sm:leading-7">
              NexTask gives you a focused place to manage tasks, priorities and
              deadlines without getting in your way.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
              <Link
                to="/signup"
                className="rounded-xl bg-black/85 px-5 py-3 text-xs font-medium text-white shadow-xl transition hover:bg-black/80 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Start organizing
              </Link>
              <Link
                to="/login"
                className="rounded-xl border border-black/10 bg-white px-5 py-3 text-xs font-medium shadow-xl transition hover:border-black/30 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-black/10 sm:mt-24 sm:grid-cols-3">
            <div className="bg-[#f7f7f5] p-6 sm:p-8">
              <p className="text-lg text-black/30 sm:text-xl">01</p>
              <h3 className="mt-4 text-base font-medium sm:mt-5 sm:text-lg">
                Stay organized
              </h3>
              <p className="mt-2 text-sm leading-6 text-black/50 sm:mt-3">
                Keep everything you need to do in one focused workspace.
              </p>
            </div>

            <div className="bg-[#f7f7f5] p-6 sm:p-8">
              <p className="text-lg text-black/30 sm:text-xl">02</p>
              <h3 className="mt-4 text-base font-medium sm:mt-5 sm:text-lg">
                Prioritize
              </h3>
              <p className="mt-2 text-sm leading-6 text-black/50 sm:mt-3">
                Quickly identify what needs your attention first.
              </p>
            </div>

            <div className="bg-[#f7f7f5] p-6 sm:p-8">
              <p className="text-lg text-black/30 sm:text-xl">03</p>
              <h3 className="mt-4 text-base font-medium sm:mt-5 sm:text-lg">
                Get things done
              </h3>
              <p className="mt-2 text-sm leading-6 text-black/50 sm:mt-3">
                Track progress and turn pending work into completed work.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-16 border-black/10 px-5 py-8 sm:mt-24 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-3 text-xs text-black/30 sm:flex-row sm:items-center sm:justify-between">
          <span>NexTask</span>
          <span>Srikar Chaganti @2026 all rights Reserved</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
