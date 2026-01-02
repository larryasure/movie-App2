import { useRef } from "react";

export default function UseRef() {
  const inputValue1 = useRef(null);
  const inputValue2 = useRef(null);
  const inputValue3 = useRef(null);

  function addNum1() {
    inputValue1.current.focus();
    inputValue1.current.style.backgroundColor = "red";
    inputValue2.current.style.backgroundColor = "";
    inputValue3.current.style.backgroundColor = "";
  }

  function addNum2() {
    inputValue2.current.focus();
    inputValue2.current.style.backgroundColor = "red";
    inputValue1.current.style.backgroundColor = "";
    inputValue3.current.style.backgroundColor = "";
  }

  function addNum3() {
    inputValue3.current.focus();
    inputValue3.current.style.backgroundColor = "red";
    inputValue1.current.style.backgroundColor = "";
    inputValue2.current.style.backgroundColor = "";
  }
  return (
    <>
      <div>
        <button onClick={addNum1}>Click me </button>
        <input type="text" className="border mt-3" ref={inputValue1} /><br />

        <button onClick={addNum2}>Click me </button>
        <input type="text" className="border mt-3" ref={inputValue2} /><br />

        <button onClick={addNum3}>Click me </button>
        <input type="text" className="border mt-3" ref={inputValue3} />
      </div>
    </>
  );
}
