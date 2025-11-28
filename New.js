import React, { useReducer } from "react";

const initial = [
  { id: 1, name: "Rahul", status: "Not Marked" },
  { id: 2, name: "Aisha", status: "Not Marked" },
];

function reducer(state, action) {
  switch (action.type) {
    case "present":
      return state.map(s => s.id === action.id ? { ...s, status: "Present" } : s);
    case "absent":
      return state.map(s => s.id === action.id ? { ...s, status: "Absent" } : s);
    case "reset":
      return state.map(s => ({ ...s, status: "Not Marked" }));
    default:
      return state;
  }
}

export default function Attendance() {
  const [students, dispatch] = useReducer(reducer, initial);

  return (
    <div>
      <h3>Attendance Tracker</h3>

      {students.map(s => (
        <div key={s.id}>
          {s.name}
          <button onClick={() => dispatch({ type: "present", id: s.id })}>P</button>
          <button onClick={() => dispatch({ type: "absent", id: s.id })}>A</button>
        </div>
      ))}

      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>

      <table border="1" cellPadding="6">
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}