import { useRef } from "react";

import "./styles.css";

export default function HandleDom() {
  const inputRefFocus = useRef(null);
  const inputRefWrite = useRef(null);

  function handleClick() {
    inputRefFocus.current.focus();
    inputRefWrite.current.value = "値を代入";
  }

  return (
    <div>
      <h1>DOM操作</h1>
      <div className="inputContainer">
        <CustomInput placeholder="フォーカスされる" inputRef={inputRefFocus} />
        <CustomInput placeholder="フォーカスされない" />
        <CustomInput inputRef={inputRefWrite} />

        <button onClick={handleClick}>DOMを操作する</button>
      </div>
    </div>
  );
}

function CustomInput({ placeholder, inputRef }) {
  return <input placeholder={placeholder} ref={inputRef} />;
}
