import { useState } from "react";
import PrescriptionForm from "../components/PrescriptionForm";
import Navbar from "../components/Navbar";

export default function PrescriptionPage() {
    const [submittedFile, setSubmittedFile] = useState(null);
    const [medicines, setMedicines] = useState([]);

    const handlePrescriptionSubmit = async (file) => {
        setSubmittedFile(file);

        // TODO: Connect to backend API
        // For now, mock the medicine data
        const mockData = [
            { name: "Paracetamol", dosage: "500mg", frequency: "2x/day" },
            { name: "Azithromycin", dosage: "250mg", frequency: "1x/day" },
        ];
        setMedicines(mockData);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="max-w-4xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-4">Upload Your Prescription</h1>
                {!submittedFile && (
                    <PrescriptionForm onSubmit={handlePrescriptionSubmit} />
                )}

                {submittedFile && (
                    <div className="mt-6">
                        <h2 className="text-xl font-semibold mb-2">Detected Medicines</h2>
                        <ul className="bg-white p-4 rounded shadow space-y-2">
                            {medicines.map((med, idx) => (
                                <li key={idx} className="border-b pb-2">
                                    <strong>{med.name}</strong> - {med.dosage} ({med.frequency})
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}
