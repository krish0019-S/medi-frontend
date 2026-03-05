import React, { useState } from "react";
import axios from "axios";
import { server_url } from "../../url/url";

function MedManger() {
  const [email, setEmail] = useState("");
  const [medicines, setMedicines] = useState([]);

  const searchMedicines = async () => {
    try {
      const response = await axios.get(server_url + `/Donor/fetchMedicines/${email}`);
      if (response.data.status === true) {
        setMedicines(response.data.data);
      } else {
        alert(response.data.msg);
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const deleteMedicine = async (id) => {
    try {
      const response = await axios.get(server_url + `/Donor/deleteMedicine/${id}`);
      
      if (response.data.status == true) {
        setMedicines(medicines.filter(med => med._id !== id));
        alert("Deleted successfully.");
      } else {
        alert(response.data.msg);
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">Medicine Manager</h1>
      
      <div className="flex gap-4 mb-6">
        <input
          type="email"
          placeholder="Enter Email ID"
          className="border p-2 flex-1 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={searchMedicines}
          className="bg-blue-600 text-black px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {medicines.length > 0 ? (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">Medicine</th>
              <th className="p-2 border">Company</th>
              <th className="p-2 border">Expiry</th>
              <th className="p-2 border">Packing</th>
              <th className="p-2 border">Use Case</th>
              <th className="p-2 border">Qty</th>
              <th className="p-2 border">Image</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((med) => (
              <tr key={med._id}>
                <td className="p-2 border">{med.med}</td>
                <td className="p-2 border">{med.comp}</td>
                <td className="p-2 border">{new Date(med.doexp).toLocaleDateString()}</td>
                <td className="p-2 border">{med.packing}</td>
                <td className="p-2 border">{med.qty}</td>
                <td className="p-2 border">{med.useage}</td>
                <td className="p-2 border">
                  <img src={med.ppic} alt="med" className="h-12 w-12 object-cover" />
                </td>
                <td className="p-2 border">
                  <button
                    onClick={() =>  deleteMedicine(med._id)}
                    className="bg-red-600 text-black px-2 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-center text-gray-500">No medicines found.</p>
      )}
    </div>
  );
}

export default MedManger;