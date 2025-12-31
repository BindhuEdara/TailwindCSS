function Image() {
  return (
    <div className=" flex flex-col justify-center items-center shadow rounded-lg bg-white p-2 ">
      <h1 className="text-2xl font-bold">Image</h1>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3sMr-IJ3bcH-c5rmtZ67wdeqU3K-7SqKjg&s" alt="flower image" className="shadow-lg hover:scale-105 rounded duration-300" />
    </div>
    )
}
export default Image;
