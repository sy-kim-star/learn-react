import Button from "./components/Button";
import Counter from "./components/Counter";
import Greeting from "./components/Greeting";
import Title from "./components/Title";

import React, { useState } from "react";

function App() {
  // logic
  const [userName, setUserName] = useState("");

  const handleButtonClick = (data) => {
    console.log("버튼 클릭 이벤트 호출", data);
    setUserName(data);
  };

  // view
  return (
    <div className="App">
      Hello React
      <Title />
      {/* Greeting 컴포넌트 가져와서 보여주기,  
      Props(부모-> 자식으로 데이터 넘겨줄때 단방향),
      자식 -> 부모으로 데이터 넘겨줄때는 이벤트 사용한다. 함수를 넘겨준다.
       */}
      <Greeting userName={userName} />
      <Button onButtonClick={handleButtonClick} />
      <Greeting userName="홍길동" />
      <Greeting userName="이순신" />
      <Greeting userName="강감찬" />
      <Greeting userName="아무개" />
      <Counter />
    </div>
  );
}

export default App;
