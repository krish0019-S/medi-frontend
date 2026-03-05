import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { server_url } from '../../url/url';

const SearchMedi = () => {
    const [cities, setCities] = useState([]);
    const [medicines, setMedicines] = useState([]);
    const [useCases, setUseCases] = useState([]);
    const [selectedCity, setSelectedCity] = useState('');
    const [selectedMedicine, setSelectedMedicine] = useState('');
    const [selectedUseCase, setSelectedUseCase] = useState('');
    const [results, setResults] = useState([]);
    const [modalData, setModalData] = useState(null);
    const [modalType, setModalType] = useState(''); // "details" or "contact"

    useEffect(() => {
        fetchCities();
        fetchMedicineName();
        fetchMedicineUseCase();
    }, []);

    async function fetchCities() {
        const resp = await axios.get( server_url + "/Needy/fetchCities");
        if (resp.data.status) {
            setCities(resp.data.msg);
        } else {
            alert(resp.data.msg);
        }
    }
    async function fetchMedicineName() {
        const resp = await axios.get(server_url + "/Needy/fetchNames");
        if (resp.data.status) {
            setMedicines(resp.data.msg);
        } else {
            alert(resp.data.msg);
        }
    }
    async function fetchMedicineUseCase() {
        const resp = await axios.get(server_url + "/Needy/fetchUseCase");
        if (resp.data.status) {
            setUseCases(resp.data.msg);
        } else {
            alert(resp.data.msg);
        }
    }
    async function handleFind() {
        const resp = await axios.get(server_url + "/Needy/findMeds", {
            params: { city: selectedCity, medicineName: selectedMedicine }
        });
        if (resp.data.status) {
            setResults(resp.data.msg);
        } else {
            alert(resp.data.msg);
        }
    }
    async function handleSearch() {
        alert(JSON.stringify())
        const resp = await axios.get(server_url + "/Needy/SearchMeds", {
            params: { city: selectedCity, useage: selectedUseCase }
        });

        if (resp.data.status) {
            setResults(resp.data.msg);
        } else {
            alert(resp.data.msg);
        }
    }



    const openModal = (med, type) => {
        setModalData(med);
        setModalType(type);
    };
    const closeModal = () => {
        setModalData(null);
        setModalType('');
    };

    return (
        <div className="min-h-screen p-4 bg-blue-100">
            <div className="bg-blue-600 text-white text-center py-4 rounded-xl font-bold text-2xl shadow">
                Search Medicines
            </div>

            <div className="grid grid-cols-4 gap-6 mt-6">
                {/* Filters */}
                <div className="col-span-1 space-y-6 bg-white p-4 rounded-xl shadow">
                    {/* City */}
                    <div>
                        <label className="block text-sm font-semibold mb-1">City</label>
                        <select
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg"
                        >
                            <option value="">Select</option>
                            {cities.map((c, idx) => (
                                <option key={idx} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    {/* Medicine */}
                    <div>
                        <label className="block text-sm font-semibold mb-1">Medicine</label>
                        <select
                            value={selectedMedicine}
                            onChange={(e) => setSelectedMedicine(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg"
                        >
                            <option value="">Select</option>
                            {medicines.map((m, idx) => (
                                <option key={idx} value={m}>{m}</option>
                            ))}
                        </select>
                    </div>
                    <button
                        type="button"
                        onClick={handleFind}
                        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                    >
                        Find
                    </button>

                    {/* Use Case */}
                    <div>
                        <label className="block text-sm font-semibold mb-1">Use Case</label>
                        <select
                            value={selectedUseCase}
                            onChange={(e) => setSelectedUseCase(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg"
                        >
                            <option value="">Select</option>
                            {useCases.map((u, idx) => (
                                <option key={idx} value={u}>{u}</option>
                            ))}
                        </select>
                    </div>
                    <button
                        onClick={handleSearch}
                        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                    >
                        Search
                    </button>
                </div>

                {/* Medicine Cards */}
                <div className="col-span-3 h-80 grid grid-cols-3 gap-4 overflow-auto">
                    {results.map((med) => (
                        <div key={med._id} className="bg-white p-4 rounded-xl shadow">
                            <div className="h-24 mb-4 rounded flex items-center justify-center">
                                <img src={med.ppic} alt={med.ppic} className="h-full object-contain" />
                            </div>
                            <p className="text-sm"><span className="font-semibold">Medicine:</span> {med.med}</p>
                            <p className="text-sm"><span className="font-semibold">Exp.:</span> {new Date(med.doexp).toLocaleDateString()}</p>
                            <p className="text-sm"><span className="font-semibold">Qty:</span> {med.qty}</p>
                            <p className="text-sm"><span className="font-semibold">City:</span> {med.city}</p>

                            <div className="flex justify-between mt-2">
                                <button
                                    onClick={() => openModal(med, 'details')}
                                    className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                                >
                                    Details
                                </button>
                                <button
                                    onClick={() => openModal(med, 'contact')}
                                    className="text-xs bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600"
                                >
                                    Contact
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {modalData && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-1/3 relative">
                        <button
                            onClick={closeModal}
                            className="absolute top-2 right-2 text-gray-500 hover:text-black"
                        >
                            &times;
                        </button>
                        {modalType === 'details' && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Medicine Details</h3>
                                <p><strong>Name:</strong> {modalData.med}</p>
                                <p><strong>Company:</strong> {modalData.comp}</p>
                                <p><strong>Expiry:</strong> {new Date(modalData.doexp).toLocaleDateString()}</p>
                                <p><strong>Packing:</strong> {modalData.packing}</p>
                                <p><strong>Use Case:</strong> {modalData.useage}</p>
                            </div>
                        )}
                        {modalType === 'contact' && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Contact Info</h3>
                                <p><strong>Email:</strong> {modalData.email}</p>
                                <p><strong>City:</strong> {modalData.city}</p>
                                <p><strong>Contact No.:</strong> {modalData.contact}</p>


                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchMedi;
