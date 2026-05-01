
"use client";
import { useState, useEffect } from "react";

export default function Admin() {
  const [rams, setRams] = useState([]);
  const [form, setForm] = useState({ name:"", price:"", image:"" });
  const [pass, setPass] = useState("");
  const [auth, setAuth] = useState(false);

  const login = () => {
    if (pass === process.env.NEXT_PUBLIC_ADMIN_PASS) setAuth(true);
    else alert("Wrong password");
  };

  const load = async () => {
    const res = await fetch("/api/rams");
    setRams(await res.json());
  };

  useEffect(() => { if (auth) load(); }, [auth]);

  const add = async () => {
    await fetch("/api/rams", {
      method: "POST",
      body: JSON.stringify(form)
    });
    setForm({ name:"", price:"", image:"" });
    load();
  };

  if (!auth) {
    return (
      <div className="admin">
        <h2>Login</h2>
        <input type="password" onChange={e=>setPass(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div className="admin">
      <h1>Dashboard</h1>

      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Price" onChange={e=>setForm({...form,price:e.target.value})}/>
      <input placeholder="Image URL" onChange={e=>setForm({...form,image:e.target.value})}/>
      <button onClick={add}>Add Ram</button>

      <ul>
        {rams.map(r => (
          <li key={r._id}>{r.name} - {r.price}</li>
        ))}
      </ul>
    </div>
  );
}
