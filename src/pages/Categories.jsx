import { useState } from "react";

function Categories() {
  const [categories, setCategories] = useState(
    JSON.parse(localStorage.getItem("categories")) || [],
  );

  const [categoryName, setCategoryName] = useState("");

  const addCategory = () => {
    if (categoryName.trim() === "") {
      alert("Please enter category name");
      return;
    }

    const newCategory = {
      id: Date.now(),
      name: categoryName,
      createdAt: new Date().toLocaleDateString(),
    };

    const updatedCategories = [...categories, newCategory];

    setCategories(updatedCategories);
    localStorage.setItem("categories", JSON.stringify(updatedCategories));

    setCategoryName("");
  };

  const deleteCategory = (id) => {
    const confirmDelete = window.confirm("Delete this category?");
    if (!confirmDelete) return;

    const updatedCategories = categories.filter(
      (category) => category.id !== id,
    );

    setCategories(updatedCategories);
    localStorage.setItem("categories", JSON.stringify(updatedCategories));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Categories</h1>
          <p className="text-gray-500 mt-1">Manage your note categories</p>
        </div>
      </div>

      <div className="bg-white border rounded p-5 mb-8">
        <h2 className="font-bold mb-4">Add New Category</h2>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter category name"
            className="border rounded px-4 py-3 flex-1"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />

          <button
            onClick={addCategory}
            className="bg-blue-600 text-white px-5 py-2 rounded"
          >
            + Add
          </button>
        </div>
      </div>

      <div className="bg-white border rounded shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left text-gray-500 text-sm">
              <th className="p-5">CATEGORY NAME</th>
              <th className="p-5">CREATED AT</th>
              <th className="p-5 text-right">ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-5 text-center text-gray-500">
                  No categories found
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="border-b">
                  <td className="p-5">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-semibold">
                      {category.name}
                    </span>
                  </td>

                  <td className="p-5 text-gray-600">{category.createdAt}</td>

                  <td className="p-5 text-right">
                    <button
                      onClick={() => deleteCategory(category.id)}
                      className="text-red-500"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t mt-8 pt-4 flex justify-between items-center text-sm text-gray-500">
        <p>
          Showing 1 - {categories.length} of {categories.length} results
        </p>

        <div className="flex items-center gap-3">
          <span>Rows:</span>

          <select className="border rounded px-2 py-1 text-gray-700">
            <option>10</option>
            <option>20</option>
            <option>50</option>
          </select>

          <span>Go to:</span>

          <input
            type="number"
            value="1"
            readOnly
            className="border rounded px-2 py-1 w-14 text-gray-700"
          />

          <button className="border px-3 py-1 rounded">‹</button>

          <button className="bg-red-500 text-white px-3 py-1 rounded">1</button>

          <button className="border px-3 py-1 rounded">›</button>
        </div>
      </div>
    </div>
  );
}

export default Categories;
