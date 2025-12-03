import TaskItem from "../TaskItem/index.jsx"

// Recibe el array de tareas y usa .map para dibujarlas
function TaskList({ tasks }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} // La Key es obligatoria en listas
          name={task.name} 
          isCompleted={task.isCompleted} 
        />
      ))}
    </ul>
  )
}

export default TaskList