import WaitlistForm from "./waitlist-form";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-xl font-semibold tracking-tight">tawqit</span>
          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-500 sm:flex">
            <a href="#features" className="transition-colors hover:text-zinc-900">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-zinc-900">
              How it works
            </a>
            <a
              href="#cta"
              className="rounded-full bg-zinc-900 px-5 py-2 text-white transition-colors hover:bg-zinc-700"
            >
              Get started
            </a>
          </nav>
          <a
            href="#cta"
            className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 sm:hidden"
          >
            Get started
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-6 pt-28 pb-24 text-center sm:pt-36 sm:pb-32">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-sm text-zinc-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Smart time management, coming soon
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-6xl sm:leading-tight">
            Take control of your time,
            <br />
            <span className="text-zinc-400">effortlessly.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-500">
            Tawqit helps you schedule smarter, track your tasks, and uncover
            productivity insights — all in one clean, distraction-free space.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              href="#cta"
              className="rounded-full bg-zinc-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
            >
              Start for free
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-zinc-200 px-8 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Learn more
            </a>
          </div>
        </section>

        <section
          id="features"
          className="border-t border-zinc-100 bg-zinc-50/50 py-24"
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="mx-auto mb-16 max-w-xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                Everything you need to stay on time
              </h2>
              <p className="mt-4 text-zinc-500">
                Intelligent tools that adapt to your workflow — not the other way
                around.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-zinc-200 bg-white p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Smart Scheduling
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  AI-powered scheduling that finds the perfect time slots across
                  your calendar — no more back-and-forth.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15a2.25 2.25 0 0 1 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Task Tracking
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  Organize tasks with priorities, deadlines, and tags. Drag,
                  drop, and never lose track of what matters.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Productivity Insights
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  Visual reports and analytics that reveal your time patterns and
                  help you work smarter every day.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Integrations
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  Seamlessly connects with Google Calendar, Slack, Notion, and
                  other tools you already use.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Team Collaboration
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  Share schedules, assign tasks, and keep your whole team aligned
                  in real time.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Privacy First
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  End-to-end encryption and full data ownership. Your schedule is
                  yours, period.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mx-auto mb-16 max-w-xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                How it works
              </h2>
              <p className="mt-4 text-zinc-500">
                Get started in minutes. No credit card required.
              </p>
            </div>

            <div className="grid gap-12 sm:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 text-xl font-bold text-white">
                  1
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Connect your calendar
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  Link your Google or Outlook calendar in one click. Tawqit
                  reads your existing events to understand your availability.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 text-xl font-bold text-white">
                  2
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Set your priorities
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  Define your goals, recurring tasks, and time blocks. Tawqit
                  learns your preferences and builds a personalized schedule.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 text-xl font-bold text-white">
                  3
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  Let Tawqit optimize
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  Sit back as Tawqit automatically schedules your day, adapts to
                  changes, and sends you smart reminders.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="cta"
          className="border-t border-zinc-100 bg-zinc-900 py-24"
        >
          <div className="mx-auto max-w-2xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Ready to master your time?
            </h2>
            <p className="mt-4 text-zinc-400">
              Join the waitlist and be the first to experience smarter scheduling.
            </p>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-100 py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <span className="text-sm font-semibold tracking-tight text-zinc-900">
            tawqit
          </span>
          <p className="text-sm text-zinc-400">
            &copy; {new Date().getFullYear()} Tawqit. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
