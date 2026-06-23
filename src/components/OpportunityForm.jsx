import { useState } from "react";

function OpportunityForm({ onSubmit }) {
    const [form, setForm] = useState({
        customerName: "",
        requirement: "",
        estimatedValue: "",
        stage: "New",
        priority: "Low",
        notes: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = (e) => {
        e.preventDefault();
        onSubmit(form);

        setForm({
            customerName: "",
            requirement: "",
            estimatedValue: "",
            stage: "New",
            priority: "Low",
            notes: "",
        });
    };

    return (
        <form
            onSubmit={submit}
            className="bg-white p-6 rounded-3xl shadow-lg space-y-4"
        >
            <h2 className="text-2xl font-bold">
                Add Opportunity
            </h2>

            <input
                name="customerName"
                placeholder="Company Name"
                className="w-full border p-3 rounded-xl"
                value={form.customerName}
                onChange={handleChange}
            />

            <textarea
                name="requirement"
                placeholder="Requirement"
                className="w-full border p-3 rounded-xl"
                value={form.requirement}
                onChange={handleChange}
            />

            <input
                name="estimatedValue"
                placeholder="Deal Value"
                className="w-full border p-3 rounded-xl"
                value={form.estimatedValue}
                onChange={handleChange}
            />

            <select
                name="stage"
                className="w-full border p-3 rounded-xl"
                value={form.stage}
                onChange={handleChange}
            >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Proposal Sent</option>
                <option>Won</option>
                <option>Lost</option>
            </select>

            <select
                name="priority"
                className="w-full border p-3 rounded-xl"
                value={form.priority}
                onChange={handleChange}
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <textarea
                name="notes"
                placeholder="Notes"
                className="w-full border p-3 rounded-xl"
                value={form.notes}
                onChange={handleChange}
            />

            <button className="w-full bg-red-500 text-white p-3 rounded-xl">
                Save Opportunity
            </button>
        </form>
    );
}

export default OpportunityForm;
