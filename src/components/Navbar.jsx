function Navbar() {
  return (
    <>
    <h1 className="text-2xl text-center font-bold p-2 shadow rounded-lg bg-white p-2">Navbar</h1>
    <nav className="bg-gray-800 text-white p-4 flex justify-end flex-col md:flex-row  gap-4">
      <a href="#" className="hover:text-blue-400">Home</a>
      <a href="#" className="hover:text-blue-400">AboutUs</a>
      <a href="#" className="hover:text-blue-400">ContactUs</a>
      </nav>
      </>
  )
}
export default Navbar;
