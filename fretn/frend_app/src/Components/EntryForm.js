import { useState } from "react";

function EntryForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [msg, setMsg] = useState("");

  const submitForm = async (e) => {
    e.preventDefault();

    const payload = {
      name: name,
      mobile: mobile,
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/save_data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      setMsg(result.message);
      setName("");
      setMobile("");
    } catch (err) {
      setMsg("API Error");
    }
  };

  return (
    <div style={{ width: "300px", margin: "40px auto" }}>
      <h3>Entry Form</h3>

      <form onSubmit={submitForm}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Mobile"
          value={mobile}
          required
          onChange={(e) => setMobile(e.target.value)}
        />
        <br /><br />

        <button type="submit">Save</button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}

export default EntryForm;


