"use client";

import { useState } from "react";
import s from "./HomepageResources.module.css";

const rows = [
  ["Transmitter", "Included", "Included", "Included", "Does the quotation include the transmitter and display?"],
  ["Mating flanges", "Included", "Extra", "Confirm", "Are mating flanges included in the quoted scope?"],
  ["Export packing", "Extra", "Included", "Included", "Does the quoted price include export packaging?"],
  ["Freight", "Excluded", "Included", "Confirm", "Are all quotations based on the same delivery point?"]
];
const intro = "Check what each supplier includes before comparing the final cost.";

export function WorksheetPreview() {
  const [active, setActive] = useState(-1);
  return (
    <div className={s.preview}>
      <table aria-describedby="scope-example">
        <caption>Quotation Scope Preview</caption>
        <thead><tr><th scope="col">Quotation Item</th>
          {["A", "B", "C"].map(letter => <th scope="col" key={letter}>Supplier {letter}</th>)}
        </tr></thead>
        <tbody>
          {rows.map(([name, a, b, c], i) => (
            <tr key={name} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} data-active={active === i}>
              <th scope="row">
                <button type="button" aria-controls="scope-question" aria-pressed={active === i}
                  onFocus={() => setActive(i)}>{name}</button>
              </th>
              {[a,b,c].map((value, index) => <td key={index} data-status={value}>{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p id="scope-example">Illustrative example only. All supplier entries are fictional.</p>
      <div className={s.question} role="status" id="scope-question">
        <span>{rows[active]?.[4] ?? intro}</span>
        {[intro, ...rows.map(row => row[4])].map(text => <span key={text} aria-hidden>{text}</span>)}
      </div>
    </div>
  );
}
