import { useState } from 'react';
import PropTypes from 'prop-types';

function TodoForm({ addTodo }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (inputValue.trim() === '') return;
    addTodo(inputValue.trim());
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '16px' }}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: '6px 8px', width: '60%' }}
      />
      <button type="submit" style={{ marginLeft: '8px', padding: '6px 10px' }}>
        Add Todo
      </button>
    </form>
  );
}

TodoForm.propTypes = {
  addTodo: PropTypes.func.isRequired,
};

export default TodoForm;
