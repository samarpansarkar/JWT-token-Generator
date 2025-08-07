import { useEffect, useRef } from "react";
import { useState, useCallback } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [jwtToken, setjwtToken] = useState("");

  const jwtTokenRef = useRef();

  const copyjwtTokenToClipboard = useCallback(() => {
    jwtTokenRef.current?.select();
    jwtTokenRef.current?.setSelectionRange(0, 100);
    window.navigator.clipboard.writeText(jwtToken);
  }, [jwtToken]);

  const jwtTokenGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+`~()+=";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setjwtToken(pass);
  }, [length, numAllowed, charAllowed, setjwtToken]);

  useEffect(() => {
    jwtTokenGenerator();
  }, [length, numAllowed, charAllowed, setjwtToken, jwtTokenGenerator]);

  return (
    <section className='flex items-center justify-center h-screen bg-green-400'>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-8 text-green-500 bg-slate-500 my-3'>
        <h1 className='text-3xl text-center'>jwtToken generator</h1>
        <br />
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input
            type='text'
            value={jwtToken}
            placeholder='jwtToken'
            readOnly
            className='outline-none w-full py-1 px-3'
            ref={jwtTokenRef}
          />
          <button
            className='outline-none bg-green-700 text-white px-3 py-0.5 shrink-0'
            onClick={copyjwtTokenToClipboard}>
            copy
          </button>
        </div>
        <div className='flex text-sm gap-x-4'>
          <div className='flex items-center gap-x-1'>
            <input
              style={{ accentColor: "rgb(34, 197, 94)" }}
              className='w-full p-4 my-2'
              type='range'
              min={6}
              max={100}
              value={length}
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type='checkbox'
              defaultChecked={numAllowed}
              id='numberInput'
              onChange={() => {
                setNumAllowed((prev) => !prev);
              }}
            />
            <label>Number</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type='checkbox'
              defaultChecked={charAllowed}
              id='characterInput'
              onChange={() => {
                setCharAllowed((prev) => !prev);
                console.log(charAllowed);
              }}
            />
            <label>Character</label>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
