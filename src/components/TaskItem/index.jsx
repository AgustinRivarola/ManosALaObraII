// Recibe el nombre y si está completada para saber si tacharla o no
function TaskItem({ name, isCompleted }) {
  return (
    <li className="task-item">
      <div className="task-content">
        <input type="checkbox" checked={isCompleted} readOnly />
        
        {/* Usamos un ternario para el estilo tachado */}
        <span style={{ textDecoration: isCompleted ? 'line-through' : 'none' }}>
          {name}
        </span>
      </div>
      <button className="delete-btn">🗑️</button>
    </li>
  )
}

export default TaskItem