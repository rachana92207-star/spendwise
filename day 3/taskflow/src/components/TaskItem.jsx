const TaskItem = ({task, onToggle, onDelete}) => {
  return (
    <li className={task.done ? 'item-done' : 'item'}>
        <span>{task.title}</span>
    </li>
  )
}


export default TaskItem;
