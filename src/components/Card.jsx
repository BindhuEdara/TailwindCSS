function Card() {
  return (
    <div className="space-y-2 p-2 flex flex-col justify-center items-center bg-gray-100 rounded shadow bg-white">
      <h1 className="text-2xl font-bold ">Card Component</h1>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3sMr-IJ3bcH-c5rmtZ67wdeqU3K-7SqKjg&s" alt=""className="rounded-lg mb-4" />
      <h2 className="text-lg font-semibold mb-2">Card Title</h2>
      <p className="text-gray-600 mb-4">Description of the Card</p>
      <button className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-600">Submit</button>
    </div>
  )
}
export default Card;
