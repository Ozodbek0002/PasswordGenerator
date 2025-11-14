import { useCallback, useEffect, useState } from "react";
import "./App.css";

function App() {
  let [lengs, setLengs] = useState(8);
  let [Password, setPasword] = useState("");
  let [isNumberic, setisNumberic] = useState(false);
  let [isCharter, setisCharter] = useState(false);

  let passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let num = "1234567890";
    let chars = "!@#$%^&*:>";

    if (isNumberic) {
      str += num;
    }

    if (isCharter) {
      str += chars;
    }

    for (let i = 1; i <= lengs; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPasword(pass);
  }, [lengs, isNumberic, isCharter]);

  useEffect(() => {
    passwordGenerator();
  }, [lengs, isNumberic, isCharter]);

  const copyToClipbord = useCallback(() => {
    navigator.clipboard.writeText(Password);
    alert("Password copied to Clipboard!");
  });

  return (
    <>
      <div className=" text-white h-screen w-full bg-black flex justify-center items-center flex-col gap-2">
        <div className="bg-gray-800 flex flex-col  gap-4 p-4 m-10 rounded-sm h-max">
          <p className="m-4 text-2xl font-bold">Password Generator</p>
          <div className="flex">
            <input
              className="bg-white text-gray-900 rounded-l-sm w-sm p-2 outline-none"
              type="text"
              placeholder="Password"
              readOnly
              value={Password}
            />
            <button
              className="bg-blue-500 p-2 rounded-r-sm cursor-pointer"
              onClick={() => copyToClipbord()}
            >
              Copy
            </button>
          </div>
          <div className="flex gap-4 justify-between w-full items-center">
            <div className="flex gap-2">
              <input
                type="range"
                min={8}
                max={50}
                value={lengs}
                onChange={(e) => setLengs(e.target.value)}
              />
              <label htmlFor="">Lengs: {lengs}</label>
            </div>
            <div className="flex gap-2">
              <input
                id="number"
                type="checkbox"
                checked={isNumberic}
                onChange={() => setisNumberic(!isNumberic)}
              />
              <label htmlFor="number">Number</label>
            </div>
            <div className="flex gap-2">
              <input
                id="character"
                type="checkbox"
                checked={isCharter}
                onChange={() => setisCharter(!isCharter)}
              />
              <label htmlFor="character">Character</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
