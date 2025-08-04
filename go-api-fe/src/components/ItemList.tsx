type Item = {
    id: number;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
};

type Props = {
    items: Item[];
    onEdit: (item: Item) => void;
    onDelete: (id: number) => void;
};

export default function ItemList({ items, onEdit, onDelete }: Props) {
    const safeItems = items ?? [];
    return (
        <div>
            <h2 className="text-xl font-bold mb-4 text-gray-700">Items</h2>
            <ul className="space-y-4">
                {safeItems.map(item => (
                    <li key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between bg-gray-50 rounded-lg p-4 shadow-sm">
                        <div className="flex-1">
                            <b className="text-lg text-blue-700">{item.name}</b>
                            <span className="ml-2 text-gray-600">{item.description}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 mt-2 sm:mt-0">
                            <button
                                onClick={() => onEdit(item)}
                                className="px-4 py-1.5 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition font-semibold shadow flex items-center justify-center gap-1 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                                title="Edit item"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-2.828 0L9 13zm0 0V17h4" /></svg>
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(item.id)}
                                className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-semibold shadow flex items-center justify-center gap-1 focus:outline-none focus:ring-2 focus:ring-red-300"
                                title="Delete item"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
