export default function Hero({ onCreate }) {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-purple-700 via-violet-700 to-indigo-900 p-7 sm:p-10">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[.2em] text-purple-200">Create · Share · Inspire</p>
      <h1 className="max-w-xl text-3xl font-extrabold leading-tight sm:text-5xl">Your ideas deserve a place to shine.</h1>
      <p className="mt-4 max-w-lg text-sm leading-6 text-purple-100 sm:text-base">Discover creative projects, share your work, and connect with creators.</p>
      <button onClick={onCreate} className="mt-6 rounded-full bg-white px-5 py-3 text-sm font-bold text-purple-800 hover:bg-purple-100">＋ Share your project</button>
    </section>
  )
}