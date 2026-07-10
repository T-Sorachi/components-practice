import { useState } from 'react';
const ShoppingCart = () => {
    const [count, setCount] = useState(0);
        return (
        <div>
        <h2>ショッピングカート</h2>
        <p>現在の個数: {count}</p>
        <button onClick={() => setCount(count + 1)}>個数を増やす</button>
        <button onClick={() => {
            if(count > 0){
                setCount(count - 1)}
                }}>個数を減らす</button>
        <button onClick={() => alert(`${count}個カートに入れました`)}>
        カートに入れる
        </button>
        </div>
  );
};

export default ShoppingCart;