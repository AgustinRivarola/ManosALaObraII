import './App.css'
import Header from './components/Header/Index.jsx'
import TaskInput from './components/TaskInput/index.jsx'
import TaskList from './components/TaskList/index.jsx'

function App() {
  
  const data = [
    { id: 1, name: "Task N", isCompleted: false },
    { id: 2, name: "Task N-1", isCompleted: false },
    { id: 3, name: "Completed Task N-2", isCompleted: true },
    { id: 4, name: "Task K", isCompleted: false },
    { id: 5, name: "Completed Task 1", isCompleted: true },
  ]

  return (
    <div className="container">
      <Header title="LISTA DE TAREAS DE AGUS" />
      <TaskInput />
      <TaskList tasks={data} />
    </div>
  )
}

export default App