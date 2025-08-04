import { useState, useEffect } from "react";

type Item = {
    id?: number;
    name: string;
    description: string;
};

type Props = {
    initialItem?: Item;
    onSubmit: (item: Item) => void;
    onCancel: () => void;
};

export default function ItemForm({ initialItem, onSubmit, onCancel }: Props) {
    const [name, setName] = useState(initialItem?.name || "");
    const [description, setDescription] = useState(initialItem?.description || "");

    useEffect(() => {
        setName(initialItem?.name || "");
        setDescription(initialItem?.description || "");
    }, [initialItem]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ ...initialItem, name, description });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md mx-auto bg-gray-50 rounded-xl shadow p-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">{initialItem ? "Edit Item" : "Add Item"}</h2>
            <div className="flex flex-col gap-4">
                <label className="block">
                    <span className="text-gray-600 font-medium">Name</span>
                    <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Name"
                        required
                        className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 bg-white"
                    />
                </label>
                <label className="block">
                    <span className="text-gray-600 font-medium">Description</span>
                    <input
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Description"
                        className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 bg-white"
                    />
                </label>
            </div>
            <div className="flex gap-3 justify-end mt-6">
                <button
                    type="submit"
                    className="px-5 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition font-semibold"
                >
                    {initialItem ? "Update" : "Create"}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-5 py-2 bg-gray-300 text-gray-700 rounded-lg shadow hover:bg-gray-400 transition font-semibold"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
