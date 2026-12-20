import styled, { keyframes } from "styled-components";
import { formatPrice, summarise } from "@/lib/order.mjs";

/** The running order, shown beside every step. */
export default function Ticket({ form, confirmed }) {
  const { lines, total } = summarise(form);
  const yearly = form.billing === "yearly";

  return (
    <Paper aria-label="Your order">
      <h2>Your order</h2>
      {lines.length > 0 ? (
        <ul>
          {lines.map(({ id, name, price }) => (
            <li key={id}>
              <span>{name}</span>
              <span>{formatPrice(price, form.billing)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>Nothing picked yet. Your plan and add-ons will show up here.</p>
      )}
      <Total>
        <span>Total per {yearly ? "year" : "month"}</span>
        <output>${total}</output>
      </Total>
      {confirmed && <Stamp>Confirmed</Stamp>}
    </Paper>
  );
}

const scallops = (edge) =>
  `radial-gradient(7px at 50% ${edge}, #0000 97%, #000) 50% ${edge} / 22px 51% repeat-x`;

const Paper = styled.aside`
  position: relative;
  padding: 36px 28px;
  background: var(--amber);
  color: var(--ink);
  mask: ${scallops("0")}, ${scallops("100%")};
  h2 {
    margin: 0 0 20px;
    font-size: 1.25rem;
    font-weight: 800;
  }
  p {
    margin: 0;
    color: var(--ink-muted);
    line-height: 1.5;
  }
  ul {
    margin: 0;
    padding: 0;
    display: grid;
    gap: 10px;
    list-style: none;
  }
  li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    font-variant-numeric: tabular-nums;
  }
  li:first-child {
    font-weight: 700;
  }
`;

const Total = styled.div`
  margin-top: 28px;
  padding-top: 20px;
  border-top: 3px dashed var(--ink);
  span {
    display: block;
  }
  output {
    display: block;
    margin-top: 8px;
    font-size: 4.5rem;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
  }
`;

const press = keyframes`
  from { opacity: 0; transform: rotate(8deg) scale(1.6); }
`;

const Stamp = styled.strong`
  position: absolute;
  top: 30px;
  right: 20px;
  padding: 4px 12px;
  border: 3px solid #a11d12;
  border-radius: 8px;
  color: #a11d12;
  font-size: 1.125rem;
  transform: rotate(8deg);
  animation: ${press} 0.25s ease-in;
`;
