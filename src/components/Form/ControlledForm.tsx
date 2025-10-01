import React from "react";

// type FormData = {
//   name: string;
//   email: string;
// };

// type FormErrors = {
//   name?: string;
//   email?: string;
// };

export const ControlledForm: React.FC = () => {
  const formData = { name: "", email: "" };
  const errors = { name: "", email: "" };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {};

  const validateForm = () => {};

  const error = (fieldName: string) => (
    <p className="error" style={{ color: "red" }}>
      {fieldName} is a required field
    </p>
  );

  // Handle form submission
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        {errors.name && <p className="error">{errors.name}</p>}
      </div>
      <div className="form-group">
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        {errors.email && <p className="error">{errors.email}</p>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};
