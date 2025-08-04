import { useEffect, useState } from "react";
import { fetchItems, createItem, updateItem, deleteItem } from "../api";
import ItemList from "../components/ItemList";
import ItemForm from "../components/ItemForm";

type ItemsPageProps = { token: string; onLogout: () => void };

export default function ItemsPage({ token, onLogout }: ItemsPageProps) {
    const [items, setItems] = useState<any[]>([]);
    const [editingItem, setEditingItem] = useState<any | null>(null);
    const [showForm, setShowForm] = useState(false);

    const loadItems = async () => {
        const res = await fetchItems(token);
        if (res.success) setItems(res.data);
    };

    useEffect(() => {
        loadItems();
        // eslint-disable-next-line
    }, [token]);

    const handleCreate = async (item: any) => {
        const res = await createItem(token, item);
        if (res.success) {
            setShowForm(false);
            loadItems();
        }
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setShowForm(true);
    };

    const handleUpdate = async (item: any) => {
        if (!item.id) return;
        const res = await updateItem(token, item.id, item);
        if (res.success) {
            setEditingItem(null);
            setShowForm(false);
            loadItems();
        }
    };

    const handleDelete = async (id: number) => {
        const res = await deleteItem(token, id);
        if (res.success) loadItems();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex flex-col w-full py-10 px-2">
            <div className="w-full flex justify-end px-8 mb-4">
                <button
                    onClick={onLogout}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition font-semibold"
                >
                    Logout
                </button>
            </div>
            <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Items</h1>
                    <button
                        onClick={() => setShowForm(true)}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition font-semibold flex items-center gap-2"
                    >
                        <span className="text-lg">＋</span> Add
                    </button>
                </div>
                <div>
                    {showForm ? (
                        <ItemForm
                            initialItem={editingItem}
                            onSubmit={editingItem ? handleUpdate : handleCreate}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingItem(null);
                            }}
                        />
                    ) : (
                        <ItemList items={items} onEdit={handleEdit} onDelete={handleDelete} />
                    )}
                </div>
            </div>
        </div>
    );
}
