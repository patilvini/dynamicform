This is a dynamic form rendering React application that allows you to:

Render forms based on a JSON schema

Handle multiple input types (text, textarea, date, dropdown, multiselect, checkbox)

Validate fields (required, pattern)

Display submitted form data in a clean table view

Easily reuse the component for different schemas

Dynamic rendering of form fields based on JSON

Form validation with error messages

Display submitted data below the form

Reusable Form component

Each form schema is a JSON object with:

title - Form title fields - Array of input field objects label - label for the field name - Unique field name (used in form data) type - descibes type of the input feild ex : text, textarea, date, dropdown, multiselect, checkbox

required - field is madatory or not