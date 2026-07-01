import React from 'react'

const Greeting = ({userName = "사용자"}) => {
  // logic
  // const userName = "홍길동";

  // view : return 키워드 옆에 작성
  return (
    <div id="greeting" className='test'>
      <h1>안녕하세요, {userName}</h1>
      <p>오늘도 행복한 하루되세요!</p>
    </div>
  )
}

export default Greeting;