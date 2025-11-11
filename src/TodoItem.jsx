import PropTypes from 'prop-types';

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  const itemStyle = {
    textDecoration: todo.completed ? 'line-through' : 'none',
  };

  return (
    <li style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      <span style={{ marginLeft: '8px', ...itemStyle }}>{todo.text}</span>
      <button onClick={() => deleteTodo(todo.id)} style={{ marginLeft: 'auto' }}>
        Delete
      </button>
    </li>
  );
}

TodoItem.propTypes = {
  todo: PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  toggleTodo: PropTypes.func.isRequired,
  deleteTodo: PropTypes.func.isRequired,
};

export default TodoItem;
