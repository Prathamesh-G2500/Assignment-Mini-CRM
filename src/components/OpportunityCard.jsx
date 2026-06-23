function OpportunityCard({ opportunity, onDelete }) {
    const user = JSON.parse(localStorage.getItem("user"));

    const isOwner = user?.id === opportunity.owner?._id;

    return (
        <div className="bg-white rounded-3xl p-5 shadow-lg">
            <div className="flex justify-between">
                <h3 className="text-xl font-bold">
                    {opportunity.customerName}
                </h3>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                    {opportunity.stage}
                </span>
            </div>

            <p className="mt-3 text-gray-600">
                {opportunity.requirement}
            </p>

            <div className="mt-4 space-y-2">
                <p>₹ {opportunity.estimatedValue}</p>
                <p>Priority: {opportunity.priority}</p>
                <p>Owner: {opportunity.owner?.name}</p>
            </div>

            {isOwner && (
                <button
                    onClick={() => onDelete(opportunity._id)}
                    className="mt-4 bg-red-500 text-white px-5 py-2 rounded-xl"
                >
                    Delete
                </button>
            )}
        </div>
    );
}

export default OpportunityCard;

