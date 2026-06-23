import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import OpportunityForm from "../components/OpportunityForm";
import OpportunityCard from "../components/OpportunityCard";

function Dashboard() {
  const [opportunities, setOpportunities] = useState([]);

  const fetchData = async () => {
    const res = await API.get("/opportunities");
    setOpportunities(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const createOpportunity = async (data) => {
    await API.post("/opportunities", data);
    fetchData();
  };

  const deleteOpportunity = async (id) => {
    await API.delete(`/opportunities/${id}`);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-3 gap-6">
        <OpportunityForm onSubmit={createOpportunity} />

        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">
            Shared Pipeline
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {opportunities.map((item) => (
              <OpportunityCard
                key={item._id}
                opportunity={item}
                onDelete={deleteOpportunity}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

