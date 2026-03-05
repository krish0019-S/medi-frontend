import React, { useState } from 'react';
import axios from 'axios';
import { server_url } from '../../url/url';

function AvailMedicineForm() {
  const [formData, setFormData] = useState({
    email: '',
    med: '',
    comp: '',
    doexp: '',
    packing: '',
    qty: '',
    useage: '',
    ppic: '',
  });

  const [imgPreview, setImgPreview] = useState();

  const handleChange = (e) => {
    
    const { name, value, files } = e.target;

    if (files) {
      const file = files[0];
      setFormData({ ...formData, [name]: file });
      setImgPreview(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const formPayload = new FormData();
  for (let key in formData) {
    formPayload.append(key, formData[key]);
  }

  try {
    const url = server_url + "/Donor/availmedicine";
    const response = await axios.post(url, formPayload, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    // alert(response.data.msg);
  } catch (err) {
    alert('Error submitting form');
    console.error(err);
  }
};


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white border-2 border-purple-900 rounded-lg p-8 shadow-lg space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">Avail Medicine</h2>

        <div className="grid grid-cols-3 gap-4 items-end">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">Email ID</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Medicine</label>
            <input
              type="text"
              name="med"
              value={formData.med}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Company</label>
            <input
              type="text"
              name="comp"
              value={formData.comp}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Date of Expiry</label>
          <input
            type="date"
            name="doexp"
            value={formData.doexp}
            onChange={handleChange}
            className="w-full border border-purple-900 rounded-md px-3 py-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Packing</label>
            <select
              type="text"
              name="packing"
              value={formData.packing}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            >
                <option value="None">Select Packing Type</option>
                <option value="Primary Packaging">Primary Packaging</option>
                <option value="Secondary Packaging">Secondary Packaging</option>
                <option value="Tertiary Packaging">Tertiary Packaging</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Quantity</label>
            <input
              type="number"
              name="qty"
              value={formData.qty}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Use Case</label>
          <input
            type="text"
            name="useage"
            value={formData.useage}
            onChange={handleChange}
            className="w-full border border-purple-900 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Medicine Image</label>
          <img src={imgPreview} alt="Preview" className="w-32 h-32 object-cover border rounded mb-2" />
          <input
            type="file"
            name="ppic"
            onChange={handleChange}
            className="block w-full text-sm text-gray-500 file:border file:border-purple-900 file:px-3 file:py-1 file:rounded-md file:bg-white"
          />
        </div>

        <div className="flex justify-center mt-6">
         <button
         type="submit"
           
            className="bg-purple-300 hover:bg-purple-400 text-blue font-semibold py-2 px-6 rounded-md"
         >
          save
         </button>
           
         
        </div>
      </form>
    </div>
  );
}

export default AvailMedicineForm;
