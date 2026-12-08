export default function ProjectCard({ project, onLike }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[.04]">
      <img src={project.image} alt={project.title} className="h-44 w-full object-cover" />
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs text-purple-200">{project.category}</span>
          <button onClick={() => onLike(project.id)} aria-label="Like project" className="text-sm hover:text-pink-400">
            {project.liked ? '❤️' : '🤍'} {project.likes}
          </button>
        </div>
        <h3 className="font-bold">{project.title}</h3>
        <p className="mt-1 text-sm text-slate-400">By {project.creator}</p>
        <p className="mt-3 text-sm leading-5 text-slate-300">{project.description}</p>
      </div>
    </article>
  )
}