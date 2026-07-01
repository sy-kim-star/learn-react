import Counter from "./components/Counter";
import Greeting from "./components/Greeting";
import Title from "./components/Title";

function App() {
  return (
    <div className="App">
      Hello React
      <Title />
      {/* <Title />
      <Title />
      <Title /> */}
      {/* Greeting 컴포넌트 가져와서 보여주기 */}
      <Greeting />
      <Counter />
    </div>
  );
}

export default App;
