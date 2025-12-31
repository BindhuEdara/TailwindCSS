function InputForm() {
  return (
    <div className="text-center shadow rounded-lg bg-white p-2">
      <h1 className="text-2xl font-bold ">Form Details</h1>
      <form action="" className="p-6 rounded-xl shadow-lg space-y-4">
        <input type="text" placeholder="Enter name" className="rounded-lg focus:outline-none focus: ring-2 focus:ring-blue-400 p-2 border" />
        <br />
        <input type="email" placeholder="Enter email" className="rounded-lg focus:outline-none focus: ring-2 focus:ring-blue-400 p-2 border"/>
        <br />
        <input type="password" placeholder="enter password" className="rounded-lg focus:outline-none focus: ring-2 focus:ring-blue-400 p-2 border" />
      </form>
    </div>
  )
}
export default InputForm;
