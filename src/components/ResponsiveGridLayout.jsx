function Grid() {
  return (
    <div className="">
      <h1 className="text-2xl text-center font-bold p-2">Grid Layout</h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-center p-2">
      <div className="bg-white p-4 shadow rounded-lg">Card1</div>
      <div className="bg-white p-4 shadow rounded-lg">Card2</div>
      <div className="bg-white p-4 shadow rounded-lg">Card3</div>
      <div className="bg-white p-4 shadow rounded-lg">Card4</div>
      <div className="bg-white p-4 shadow rounded-lg">Card5</div>
      <div className="bg-white p-4 shadow rounded-lg">Card6</div>
      </div>
      </div>
  )
}
export default Grid;
