import { useEffect, useState } from "react";
import axios from "axios";

export default function AddFAQ() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [faqs, setFaqs] = useState([]);
  const [editingId, setEditingId] = useState(null);

  /* ================= FETCH FAQS ================= */
  const fetchFaqs = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/faqs`);
      setFaqs(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  /* ================= SUBMIT (ADD / UPDATE) ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // UPDATE FAQ
        await axios.put(`${import.meta.env.VITE_API_URL}/api/faqs/${editingId}`, {
          question,
          answer,
        });

        setEditingId(null);
      } else {
        // CREATE FAQ
        await axios.post(`${import.meta.env.VITE_API_URL}/api/faqs`, {
          question,
          answer,
        });
      }

      setQuestion("");
      setAnswer("");
      fetchFaqs();
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= DELETE FAQ ================= */
  const deleteFaq = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/faqs/${id}`);
      fetchFaqs();
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= EDIT FAQ ================= */
  const editFaq = (faq) => {
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setEditingId(faq._id);
  };

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h2 className="text-2xl font-bold mb-6">
        {editingId ? "Edit FAQ" : "Add FAQ"}
      </h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-4 mb-10">
        <input
          type="text"
          placeholder="Enter Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full border p-3 rounded"
          required
        />

        <textarea
          placeholder="Enter Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full border p-3 rounded"
          required
        />

        <button className="bg-black text-white px-5 py-2 rounded">
          {editingId ? "Update FAQ" : "Add FAQ"}
        </button>
      </form>

      {/* FAQ LIST */}
      <div className="space-y-4">
        {faqs.length === 0 ? (
          <p className="text-gray-500">No FAQs added yet</p>
        ) : (
          faqs.map((faq) => (
            <div
              key={faq._id}
              className="border p-4 rounded shadow-sm bg-white"
            >
              <h3 className="font-bold text-lg">{faq.question}</h3>
              <p className="text-gray-600 mt-1">{faq.answer}</p>

              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => editFaq(faq)}
                  className="px-3 py-1 bg-blue-500 text-white rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteFaq(faq._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}