import { useState } from 'react';

const Greeting = () => {
  const [name, setName] = useState('');

  const handleInput = (event) => {
    setName(event.target.value);
  };

  const greet = (userName) => {
    alert(`Hello, "${userName}" !`);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="名前を入力してください"
        onChange={handleInput}
      />

      <button onClick={() => greet(name)}>
        あいさつする
      </button>
    </div>
  );
};

export default Greeting;