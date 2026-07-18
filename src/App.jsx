import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    setTask([...task, { title, details }]);
    setTitle("");
    setDetails("");
  };

  return (
    <div className="h-screen bg-blue-800 text-black lg:flex">
      <form
        onSubmit={submitHandler}
        className="flex p-10 items-start flex-col gap-5 lg:w-1/2"
      >
        <h1 className="text-4xl font-bold mb-2 text-white">Recent Notes</h1>
        <div className="flex bg-amber-100 w-full p-10 items-start flex-col gap-5 border-2">
          <input
            type="text"
            placeholder="Enter Notes heading"
            className="px-5 py-2 border-2 w-full font-medium rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="px-5 py-2 h-20 border-2 w-full rounded items-start flex-row"
            placeholder="Write Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <button className="active:bg-gray-800 w-full font-medium text-black py-2 px-5 rounded border-2">
            Add Notes
          </button>
        </div>
      </form>

      <div className="lg:w-1/2 p-6 border-1/2">
        <h1 className="text-xl font-bold text-white mb-4">Yours Notes</h1>
        <div className="flex flex-wrap gap-5 justify-start items-start overflow-auto h-[80vh]">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-44 w-40 rounded-xl text-black p-4 bg-white bg-cover bg-center flex flex-col justify-between relative shadow-lg"
                style={{ backgroundImage: "url('https://gstatic.com')" }}
              >
                <div className="pt-2">
                  {/* FIX: added ?. to prevent crash */}
                  <h3 className="leading-tight text-xl font-bold ">
                    {" "}
                    {elem?.title}{" "}
                  </h3>
                  <p className="mt-1 leading-tight text-sm font-medium text-gray-700">
                    {" "}
                    {elem?.details}{" "}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
