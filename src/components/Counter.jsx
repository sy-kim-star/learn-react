import React, { useEffect, useState } from 'react';

const Counter = () => {
  /* logic */
  // let count = 0;
  //[기본값이 0인 숫자 데이타, 데이터의 값을 변경하는 함수]
  const [count, setCount] = useState(0);
  
  const handleIncrease = () => {
    console.log("1 증가");
    //count+= 1;
    setCount(count+1); // react가 마지막에 실행한다. 즉, 콘솔을 찍고 나서 마지막에 실행한다.
    // console.log("🚀 ~ count:", count);    
  }

  const handleDecrease = () => {
    // -1버튼 클릭시 로직
    // console.log("1 감소");
    // setCount(count-1);
    if (count > 0) {
      setCount((prev) => prev -1)
    }
  }

  // state 변경을 감지해주는 함수 : useEffect
  useEffect(() => {
    // count 값이 변경되었을 때 실행하는 함수 부분
    console.log("🚀 ~ count:", count);
  }, [count])

  /* viewer */
  return (
    <div style={{backgroundColor: "pink", padding: "12px", border: "solid blue"}}>Counter
    <h1>{count}</h1>
    <button type="button" onClick={handleIncrease}>+ 1</button>
    <button type="button" onClick={handleDecrease}>- 1</button>
    </div>
  );
};

export default Counter;