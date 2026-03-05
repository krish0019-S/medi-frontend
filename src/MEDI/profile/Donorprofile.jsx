import React, { useState } from 'react';
import axios from 'axios';
import './DonorProfile.css';
import { server_url } from '../../url/url';

function DonorProfile() {
  const [formData, setFormData] = useState({
    email: '',
    dname: '',
    contact: '',
    address: '',
    city: '',
    occu: '',
    dob: '',
    apic: '',
    ppic: '',
  });

  const [adharPreview, setAdharPreview] = useState();
  const [profilePreview, setProfilePreview] = useState();

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      const file = files[0];
      setFormData({ ...formData, [name]: file });

      if (name === 'apic') {
        setAdharPreview(URL.createObjectURL(file));
      }
      if (name === 'ppic') {
        setProfilePreview(URL.createObjectURL(file));
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // alert(JSON.stringify())

    const formPayload = new FormData();
    for (let key in formData) {
      formPayload.append(key, formData[key]);
    }

    try {
      const res = await axios.post(server_url + "/Donor/dprofile", formPayload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.status === true) alert(res.data.msg);
      // else alert(res.data.msg);
    } catch (err) {
      alert("Something went wrong.");
      console.error(err);
    }
  };

  async function doSearch() {
    let url = server_url + `/Donor/doFind?email=${formData.email}`;
    

    // let email = formData.email;

    try {
      const resp = await axios.get(url);

      console.log(resp.data);

      if (resp.data.status === true) {
        const data = resp.data.msg;

        // Fill form with received data
        setFormData({
          ...formData,
          dname: data.dname || "",
          contact: data.contact || "",
          address: data.address || "",
          city: data.city || "",
          occu: data.occu || "",
          dob: data.dob ? data.dob.slice(0, 10) : "",
          apic: data.apic || null,
          ppic: data.ppic || null,
        });;

        // Set image previews if URLs are available
        if (data.apic) setAdharPreview(data.apic);
        if (data.ppic) setProfilePreview(data.ppic);
      } else {
        alert("Error: " + resp.data.msg);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Server error while fetching data");
    }
  }

  async function doUpdate()
  {
    
    let url= server_url + "/Donor/doUpdate";

    let fd=new FormData();
    for(let prop in formData)
    {
        fd.append(prop,formData[prop]);
    }
    let resp= await axios.post(url,fd,{headers: {'Content-Type': 'multipart/form-data'  } });
    if(resp.data.status==true)
    { 
        // alert("Update:"+resp.data.msg);
    }
    else
    {
      alert(resp.data.msg);
    }
  }


  return (
    <div className="donor-profile-container">
      <form
        onSubmit={handleSubmit}
        className="donor-profile-form"
      >
        <h2 className="donor-profile-title">Donor Profile</h2>

        <div className="donor-profile-search-row">
          <div>
            <label className="donor-profile-label">Email ID</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="donor-profile-input"
              required
            />
          </div>
          <input
            type="button"
            value="Search"
            onClick={doSearch}
            className="donor-profile-btn"
          />
            
          
        </div>

        <div className="donor-profile-grid">
          <div>
            <label className="donor-profile-label">Name</label>
            <input
              type="text"
              name="dname"
              value={formData.dname}
              onChange={handleChange}
              className="donor-profile-input"
            />
          </div>
          <div>
            <label className="donor-profile-label">Contact Number</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="donor-profile-input"
            />
          </div>
        </div>

        <div className="donor-profile-grid">
          <div>
            <label className="donor-profile-label">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="donor-profile-input"
            />
          </div>
          <div>
            <label className="donor-profile-label">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="donor-profile-input"
            />
          </div>
        </div>

        <div className="donor-profile-grid">
          <div>
            <label className="donor-profile-label">Occupation</label>
            <select
              name="occu"
              value={formData.occu}
              onChange={handleChange}
              className="donor-profile-select"
            >
              <option value="Select">Select</option>
              <option value="bussinessmen">Businessmen</option>
              <option value="seller">Seller</option>
              <option value="Transport">Transport</option>
            </select>
          </div>
          <div>
            <label className="donor-profile-label">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="donor-profile-input"
            />
          </div>
        </div>

        <div className="donor-profile-grid">
          <div>
            <label className="donor-profile-label mb-1">Upload Aadhar Card</label>
            <img src={adharPreview} alt="Aadhar Preview" className="donor-profile-img-preview" />
            <input
              type="file"
              name="apic"
              onChange={handleChange}
              className="donor-profile-file-input"
            />
          </div>
          <div>
            <label className="donor-profile-label mb-1">Upload Profile Pic</label>
            <img src={profilePreview} alt="Profile Preview" className="donor-profile-img-preview" />
            <input
              type="file"
              name="ppic"
              onChange={handleChange}
              className="donor-profile-file-input"
            />
          </div>
        </div>

        <div className="donor-profile-actions">
          <button
            type="submit"
            className="donor-profile-btn"
          >
            Save
          </button>
          <button
            type="button"
            onClick={doUpdate}
            className="donor-profile-btn"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
}

export default DonorProfile;
