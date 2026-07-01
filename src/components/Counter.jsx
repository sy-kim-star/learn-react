import React from 'react';

const Counter = () => {
  // logic
  // let count = 0;

  //[기본값이 0인 숫자 데이타, 함수]
  // const [count, setCount] = useState(0)
  let count = 0;

  const handleIncrease = () => {
    // console.log("1 더하기");
    count = count + 1;
    console.log("🚀 ~ handleIncrease ~ count:", count)    
    //count+= 1;    
  }

  // viewer
  return (
    <div style={{backgroundColor: "pink", padding: "12px"}}>Counter
    <h1>{count}</h1>
    <button type="button" onClick={handleIncrease}>+ 1</button>
    <button type="button">- 1</button>
    </div>
  );
};

export default Counter;