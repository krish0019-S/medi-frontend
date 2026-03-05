import React, { useState } from 'react';
import axios from 'axios';
import { server_url } from '../../url/url';

export default function NeedyProfilePage() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    contact: '',
    address: '',
    city: '',
    useType: '',
    healthProblems: '',
    idProof: '',
   
  });

  const handleChange = (e) => {
    const { name, value} = e.target;

    
      setFormData({...formData,[name]:value})
    
  };

  
  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Submitting:", formData); // DEBUG
  // alert(JSON.stringify(formData)); // DEBUG

  let url = server_url + "/Needy/nprofile";
  const formPay = new FormData();

  // Append all fields to FormData
  for (let key in formData) {
    formPay.append(key, formData[key]);
  }

  try {
    const res = await axios.post(url, formPay, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    if (res.data.status === true) alert(res.data.msg);
    else alert(res.data.msg);
  } catch (err) {
    alert("Something went wrong.");
    console.error(err);
  }
};


  async function doNSearch() {
  // Check if email is entered
  if (!formData.email) {
    alert("Please enter an email address.");
    return;
  }

  let url = server_url + `/Needy/NSearch?email=${formData.email}`;
  console.log("Searching with URL:", url);

  try {
    const resp = await axios.get(url);
    console.log("Response received:", resp.data);

    if (resp.data.status === true) {
      const data = resp.data.msg;

      console.log("Fetched user data:", data);

      // Update formData with new data
      setFormData(prev => ({
        ...prev,
        name: data.name || "",
        contact: data.contact || "",
        address: data.address || "",
        city: data.city || "",
        useType: data.useType || "",
        healthProblems: data.healthProblems || "",
        idProof: data.idProof || "",
        proofPic: null, // Clear the file input if any
        previewUrl: data.proofPic || "", // Set preview URL if available
      }));
    } else {
      console.warn("Server responded with an error:", resp.data.msg);
      alert("User not found or error: " + JSON.stringify(resp.data.msg));
    }
  } catch (err) {
    console.error("Error while fetching data:", err);
    alert("Error occurred while contacting server. Check console for details.");
  }
}


async function doUpdate()
  {
    // alert(JSON.stringify())
    let url= server_url + "/Needy/NUpdate";

  let fd=new FormData();
  for(let prop in formData)
  {
      fd.append(prop,formData[prop]);
  }
    let resp= await axios.post(url,fd,{headers: {'Content-Type': 'multipart/form-data'  } });
    if(resp.data.status==true)
    {
        alert("Updated");
    }
    else
    {
      alert(resp.data.msg);
    }
  }



  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white border-2 border-purple-900 rounded-lg p-8 shadow-lg space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">Needy Profile Page</h2>

        {/* Email */}
        <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">Email Id</label>
  <div className="flex gap-2">
    <input
      type="email"
      name="email"
      value={formData.email}
      onChange={handleChange}
      className="flex-1 border border-purple-900 rounded-md px-3 py-2"
      required
    />
    <input
      type="button"
      value="Fetch"
      onClick={doNSearch}
      className="bg-purple-300 hover:bg-purple-400 text-blue font-semibold px-4 py-2 rounded-md"
   />
    
    
  </div>
</div>
        {/* Name and Contact */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Contact</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Address and City */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full border border-purple-900 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Use Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Use Type</label>
          <div className="flex items-center gap-4 mt-2">
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="useType"
                value="Self"
                checked={formData.useType === 'Self'}
                onChange={handleChange}
                className="form-radio text-purple-600"
              />
              <span className="ml-2">Self</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="useType"
                value="NGO"
                checked={formData.useType === 'NGO'}
                onChange={handleChange}
                className="form-radio text-purple-600"
              />
              <span className="ml-2">NGO</span>
            </label>
          </div>
        </div>

        {/* Health Problems */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Health Problems</label>
          <input
            type="text"
            name="healthProblems"
            value={formData.healthProblems}
            onChange={handleChange}
            className="w-full border border-purple-900 rounded-md px-3 py-2"
          />
        </div>

        {/* ID Proof */}
        <div>
          <label className="block text-sm font-medium text-gray-700">ID Proof</label>
          <select
            name="idProof"
            value={formData.idProof}
            onChange={handleChange}
            className="w-full border border-purple-900 rounded-md px-3 py-2"
          >
            <option value="">Select</option>
            <option value="Pan Card">Pan Card</option>
            <option value="Aadhar Card">Aadhar Card</option>
            <option value="Driving License">Driving License</option>
            <option value="Passport">Passport</option>
          </select>
        </div>

        {/* Upload Proof Pic */}
       {/* Upload Proof Pic with Preview */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">Upload Proof Pic</label>
  <input
    type="file"
    name="proofPic"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files[0];
      if (file) {
        setFormData((prevData) => ({
          ...prevData,
          proofPic: file,
          previewUrl: URL.createObjectURL(file),
        }));
      }
    }}
    className="block w-full text-sm text-gray-500 file:border file:border-purple-900 file:px-3 file:py-1 file:rounded-md file:bg-white"
  />

  {formData.previewUrl && (
    <div className="mt-4">
      <p className="text-sm text-gray-600 mb-1">Preview:</p>
      <img
        src={formData.previewUrl}
        alt="ID Proof Preview"
        className="max-w-xs border border-gray-300 rounded-md shadow-sm"
      />
    </div>
  )}
</div>

        {/* Submit Buttons */}
        <div className="flex justify-center space-x-4 mt-6">
          <input
            type="submit"
            value="Submit"
            className="bg-purple-300 hover:bg-purple-400 text-blue font-semibold py-2 px-6 rounded-md"
          />
            
          
          <button
            type="button"
             onClick={doUpdate}
            className="bg-purple-300 hover:bg-purple-400 text-blue font-semibold py-2 px-6 rounded-md"
          >
            Modify
          </button>
        </div>
      </form>
    </div>
  );
}
