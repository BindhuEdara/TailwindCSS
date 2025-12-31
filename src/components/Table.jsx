function Table() {
  return (
    <div className="text-center items-center flex flex-col space-y-2 p-2 shadow rounded-lg bg-white">
      <h1 className="text-2xl font-bold">Table Styling</h1>
      <table>
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-gray-200">
            <td className="border p-2">John</td>
            <td className="border p-2">john@gmail.com</td>
            <td className="border p-2">Not Married</td>
          </tr>
          <tr className="hover:bg-gray-200">
            <td className="border p-2">Ani</td>
            <td className="border p-2">ani@gmail.com</td>
            <td className="border p-2">Married</td>
          </tr>
          <tr className="hover:bg-gray-200">
            <td className="border p-2">Mini</td>
            <td className="border p-2">mini@gmail.com</td>
            <td className="border p-2">Married</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
export default Table;
