import { useRef, useState } from "react";

import HandleDom from "./handleDom";
import "./styles.css";

export default function Ref() {
  const numRef = useRef(0);
  const [numState, setNumState] = useState(0);
  let num = 0;

  const handleVariableClick = () => {
    // 再レンダーされると0に初期化される
    num += 1;
    console.log(num);
  };

  const handleStateClick = () => {
    setNumState(numState + 1);
  };

  const handleRefClick = () => {
    numRef.current += 1;
  };

  const handleResetClick = () => {
    num = 0;
    numRef.current = 0;
    setNumState(0);
  };

  return (
    <div className="layout">
      <div>
        <h1>refは更新されても再レンダーされない</h1>
        <p>numの値：{num}</p>
        <p>stateの値：{numState}</p>
        <p>refの値：{numRef.current}</p>
        <div className="buttonContainer">
          <button onClick={handleVariableClick}>numを+1するボタン</button>
          <button onClick={handleStateClick}>stateを+1するボタン</button>
          <button onClick={handleRefClick}>refを+1するボタン</button>
          <button onClick={handleResetClick}>リセットボタン</button>
        </div>
      </div>
      <HandleDom />
    </div>
  );
}
