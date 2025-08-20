'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Trash2, Plus } from 'lucide-react'

export default function Home() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')

  async function refresh() {
    const res = await fetch('/api/todos')
    setTodos(await res.json())
  }

  useEffect(() => { refresh() }, [])

  async function addTodo(e) {
    e.preventDefault()
    await fetch('/api/todos', { 
      method: 'POST', 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }) 
    })
    setTitle('')
    refresh()
  }

  async function toggle(id, done) {
    await fetch('/api/todos', { 
      method: 'PUT', 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, done: !done }) 
    })
    refresh()
  }

  async function remove(id) {
    await fetch('/api/todos', { 
      method: 'DELETE', 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }) 
    })
    refresh()
  }

  return (
    <main className="max-w-xl mx-auto py-10 px-5 font-sans">
      <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        🚀 Todo App
      </h1>

      <form onSubmit={addTodo} className="flex gap-3 mb-6">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Tambah todo..."
          required
          className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
        />
        <button className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl shadow-md transition-all">
          <Plus size={18}/> Tambah
        </button>
      </form>

      <ul className="space-y-3">
        <AnimatePresence>
          {todos.map((t) => (
            <motion.li
              key={t.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center justify-between bg-white p-4 rounded-xl shadow hover:shadow-lg transition-all"
            >
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggle(t.id, t.done)}
                  className="w-5 h-5 accent-blue-500"
                />
                <span className={`text-lg ${t.done ? 'line-through text-gray-400' : ''}`}>
                  {t.title}
                </span>
              </label>

              <button
                onClick={() => remove(t.id)}
                className="p-2 rounded-full hover:bg-red-100 text-red-500 transition"
              >
                <Trash2 size={18}/>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {todos.length === 0 && (
        <p className="text-center text-gray-400 mt-6">Belum ada todo ✨</p>
      )}
    </main>
  )
}
