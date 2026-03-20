import { useState } from 'react'
import { Plus } from 'lucide-react' // Ícone de "+" pra dar um charme no botão
import TaskCard from './TaskCard'

export default function ToDoList() {
  const [tasks, setTasks] = useState<{ text: string; completed: boolean }[]>([])
  const [newTask, setNewTask] = useState<string>("")

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setNewTask(e.target.value)
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks(prevTasks => [...prevTasks, { text: newTask, completed: false }])
      setNewTask("")
    }
  }

  function deletetask(index: number) {
    const updatedTasks = tasks.filter((_, taskIndex) => taskIndex !== index)
    setTasks(updatedTasks)
  }

  function concludeTask(index: number) {
    const updatedTasks = tasks.map((t, taskIndex) => 
      taskIndex === index ? { ...t, completed: !t.completed } : t
    )
    setTasks(updatedTasks)
  }

  return (
    <div className='bg-neutral-950 min-h-screen flex flex-col items-center justify-start p-6 text-neutral-100 selection:bg-white/10'>
      
      <h1 className='font-light text-2xl tracking-tight mb-8 text-neutral-100 bg-clip-text'>
        Tasks
      </h1>

      <div className='flex gap-2 w-full max-w-md mb-8'>
        <input 
          className='flex-1 bg-neutral-900 border border-neutral-800 text-neutral-100 px-4 py-2.5 rounded-xl placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:border-transparent transition-all'
          type="text" 
          placeholder='Add a task...' 
          value={newTask} 
          onChange={handleInputChange} 
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        
        <button 
          className='bg-white text-neutral-950 hover:bg-neutral-200 px-5 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 active:scale-95'
          onClick={addTask}
        >
          <Plus size={20} />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>

      <ol className='w-full max-w-md flex flex-col gap-1'>
        {tasks.length > 0 ? (
          tasks.map((task, index) => (
            <TaskCard 
              key={index} 
              task={task.text} 
              completed={task.completed}
              index={index} 
              onConclude={concludeTask} 
              onDelete={deletetask} 
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-neutral-900 rounded-3xl">
            <p className='text-sm text-neutral-600 font-medium'>No tasks yet</p>
          </div>
        )}
      </ol>
    </div>
  )
}