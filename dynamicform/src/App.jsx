import { useState } from "react";

import Form from "./components/Form.jsx";
import { formData } from "./data.js";

export default function App() {
  const [submittedData, setSubmittedData] = useState(null);
  const handleFormSubmit = (data) => {
    setSubmittedData(data); // ✅ store submitted data
  };

  return (
    <div>
      {formData ? (
        <Form schema={formData} onSubmit={handleFormSubmit} />
      ) : (
        <p style={{ textAlign: "center", marginTop: "50px" }}>
          Loading form...
        </p>
      )}

      {/* Display submitted data in table */}
      {submittedData && (
        <div className="submitted-data">
          <h3>Submitted Form Data:</h3>
          <table className="submitted-table">
            <tbody>
              {formData?.fields?.map((field) => (
                <tr key={field.name}>
                  <td className="field-label">{field.label}</td>
                  <td className="field-value">
                    {Array.isArray(submittedData[field.name])
                      ? submittedData[field.name].join(", ")
                      : submittedData[field.name]?.toString() || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
