import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'
import Footer from './components/Footer'

const startingProjects = [
  { id: 1, title: 'Neon Dreams', creator: 'Maya Chen', category: 'Music', likes: 89, liked: false, description: 'A colorful music video inspired by city lights.', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=900' },
  { id: 2, title: 'Urban Symphony', creator: 'Alex Rivera', category: 'Short Film', likes: 76, liked: false, description: 'A cinematic look at everyday life in the city.', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=900' },
  { id: 3, title: 'Brand Identity', creator: 'Anna Lee', category: 'Design', likes: 56, liked: false, description: 'A clean visual identity for a modern creative brand.', image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=900' },
  { id: 4, title: 'Motion Graphics', creator: 'Josh T.', category: 'Art', likes: 27, liked: false, description: 'An experiment with color, movement, and shapes.', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900' },
]

export default function App() {
  const [projects, setProjects] = useState(startingProjects)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [light, setLight] = useState(false)
  const [title, setTitle] = useState('')
  const [creator, setCreator] = useState('')
  const [description, setDescription] = useState('')

  // useState controls search, category, likes, theme, and the add-project form.
  const categories = ['All', 'Design', 'Short Film', 'Music', 'Art']
  const visibleProjects = projects.filter(project => {
    const matchesSearch = `${project.title} ${project.creator}`.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || project.category === category
    return matchesSearch && matchesCategory
  })

  function toggleLike(id) {
    setProjects(oldProjects => oldProjects.map(project =>
      project.id === id
        ? { ...project, liked: !project.liked, likes: project.likes + (project.liked ? -1 : 1) }
        : project
    ))
  }

  function addProject(event) {
    event.preventDefault()
    if (!title.trim() || !creator.trim() || !description.trim()) return
    const newProject = {
      id: Date.now(), title, creator, description, category: 'Design',
      likes: 0, liked: false,
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900'
    }
    setProjects(oldProjects => [newProject, ...oldProjects])
    setTitle(''); setCreator(''); setDescription(''); setShowForm(false); setCategory('All')
  }

  return (
    <div className={light ? 'light min-h-screen' : 'min-h-screen'}>
      <div className="mx-auto min-h-screen max-w-6xl px-4 text-white sm:px-6">
        <Navbar onHome={() => { setSearch(''); setCategory('All') }} onExplore={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} onTheme={() => setLight(!light)} light={light} />
        <main className="py-8">
          <Hero onCreate={() => setShowForm(true)} />

          {showForm && (
            <form onSubmit={addProject} className="my-8 grid gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-5 sm:grid-cols-2">
              <h2 className="text-xl font-bold sm:col-span-2">Share a project</h2>
              <input className="field" placeholder="Project title" value={title} onChange={e => setTitle(e.target.value)} required />
              <input className="field" placeholder="Creator name" value={creator} onChange={e => setCreator(e.target.value)} required />
              <textarea className="field sm:col-span-2" placeholder="Short description" value={description} onChange={e => setDescription(e.target.value)} required />
              <div className="flex gap-2 sm:col-span-2">
                <button className="rounded-full bg-purple-600 px-5 py-2 font-semibold">Publish</button>
                <button type="button" onClick={() => setShowForm(false)} className="rounded-full border border-white/20 px-5 py-2">Cancel</button>
              </div>
            </form>
          )}

          <section id="projects" className="pt-10">
            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="text-sm font-semibold uppercase tracking-widest text-purple-300">Community feed</p><h2 className="mt-1 text-2xl font-bold">Featured Projects</h2></div>
              <input className="field max-w-sm" placeholder="Search projects or creators..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="mb-6 flex flex-wrap gap-2">
              {categories.map(item => (
                <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm ${category === item ? 'bg-purple-600 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}>{item}</button>
              ))}
            </div>
            {visibleProjects.length ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProjects.map(project => <ProjectCard key={project.id} project={project} onLike={toggleLike} />)}
              </div>
            ) : <p className="rounded-xl bg-white/5 p-8 text-center text-slate-400">No projects found. Try another search.</p>}
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}