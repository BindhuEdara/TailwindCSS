import Image from "./Image";
import InputForm from "./InputForm";
import Navbar from "./Navbar";
import Table from "./Table";

function MiniApp() {
  return (
    <>
      <h1 className="text-2xl font-bold text-center p-2" >Mini Responsive App</h1>
      <div>
        <nav className="bg-gray-800 text-white p-4 flex flex-col justify-end md:flex-row gap-4 ">
        <a href="#" className="hover:text-blue-400">Home</a>
        <a href="#" className="hover:text-blue-400">Features</a>
        <a href="#" className="hover:text-blue-400">Contact</a>
      </nav>
      </div>
       <section className="flex flex-col justify-center items-center space-y-2 py-3">
      <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
      Tailwind Responsive UI
     </h2>
    <Image />
      </section>
       <section className="p-6 overflow-x-auto">
    <table className="w-full ">
      <tr className="bg-gray-200 border">
        <th className="border p-2">A</th>
        <th className="border p-2">B</th>
        <th className="border p-2">C</th>
      </tr>
      <tr className="hover:bg-gray-200 border text-center">
        <td className="border p-2">1</td>
        <td className="border p-2">2</td>
        <td className="border p-2">3</td>
      </tr>
    </table>
  </section>
      <InputForm />
    </>
    )
}
export default MiniApp;
