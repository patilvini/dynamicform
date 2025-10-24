import React, { useState } from "react";

const Form = ({ schema, onSubmit }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
    // Re-validate field on change
    const field = schema.fields.find((f) => f.name === name);
    if (field) {
      const err = validateField(field, value);
      setErrors({ ...errors, [name]: err });
    }
  };

  const validateField = (field, value) => {
    if (
      field.required &&
      (value === "" || value === undefined || value === null)
    ) {
      return `${field.label} is required`;
    }
    if (field.validation?.pattern) {
      const regex = new RegExp(field.validation.pattern);
      if (!regex.test(value)) return field.validation.message;
    }
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    schema.fields.forEach((field) => {
      const err = validateField(field, formData[field.name]);
      if (err) newErrors[field.name] = err;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
      setFormData({});
      setErrors({});
    }
  };

  // Enable submit only if all required fields are filled and valid
  const isFormValid = () => {
    return schema.fields.every((field) => {
      if (!field.required) return true;
      const value = formData[field.name];
      const err = validateField(field, value);
      return !err;
    });
  };

  const renderField = (field) => {
    switch (field.type) {
      case "text":
        return (
          <input
            type="text"
            name={field.name}
            value={formData[field.name] || ""}
            onChange={(e) => handleChange(field.name, e.target.value)}
            placeholder={field.label}
            className="form-input"
          />
        );
      case "textarea":
        return (
          <textarea
            name={field.name}
            value={formData[field.name] || ""}
            onChange={(e) => handleChange(field.name, e.target.value)}
            placeholder={field.label}
            className="form-textarea"
          />
        );
      case "date":
        return (
          <input
            type="date"
            name={field.name}
            value={formData[field.name] || ""}
            onChange={(e) => handleChange(field.name, e.target.value)}
            className="form-input"
          />
        );
      case "dropdown":
        return (
          <select
            name={field.name}
            value={formData[field.name] || ""}
            onChange={(e) => handleChange(field.name, e.target.value)}
            className="form-select"
          >
            <option value="">Select {field.label}</option>
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      case "multiselect":
        return (
          <select
            multiple
            name={field.name}
            value={formData[field.name] || []}
            onChange={(e) =>
              handleChange(
                field.name,
                Array.from(e.target.selectedOptions, (o) => o.value)
              )
            }
            className="form-multiselect"
          >
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      case "checkbox":
        return (
          <input
            type="checkbox"
            checked={formData[field.name] || false}
            onChange={(e) => handleChange(field.name, e.target.checked)}
            className="form-checkbox"
          />
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2 className="form-title">{schema.title}</h2>

      {schema.fields.map((field) => (
        <div key={field.name} className="form-field">
          <label className="form-label">{field.label}</label>
          {renderField(field)}
          {errors[field.name] && (
            <p className="form-error">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <button
        type="submit"
        className={!isFormValid() ? "disable-button" : "form-button"}
        disabled={!isFormValid()} // ✅ enabled only when all required fields are valid
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
