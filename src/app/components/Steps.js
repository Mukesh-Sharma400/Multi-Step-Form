import styled from "styled-components";

/** Progress through the form. Finished steps can be reopened. */
export default function Steps({ names, current, unlocked, onSelect }) {
  return (
    <nav aria-label="Form steps">
      <List>
        {names.map((name, index) => (
          <li key={name}>
            <Step
              type="button"
              aria-current={index === current ? "step" : undefined}
              disabled={index > unlocked}
              onClick={() => onSelect(index)}
              $reached={index <= current}
            >
              <span>{index + 1}</span> {name}
            </Step>
          </li>
        ))}
      </List>
    </nav>
  );
}

const List = styled.ol`
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  list-style: none;
`;

const Step = styled.button`
  width: 100%;
  min-height: 48px;
  padding: 10px 0 0;
  border: 0;
  border-top: 5px solid
    ${({ $reached }) => ($reached ? "var(--amber)" : "var(--faint-line)")};
  background: none;
  color: var(--muted);
  font: inherit;
  font-size: 0.9375rem;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s;
  &[aria-current] {
    color: var(--text);
    font-weight: 700;
  }
  &:disabled {
    cursor: default;
  }
  &:hover:enabled {
    color: var(--text);
  }
  @media (max-width: 480px) {
    span {
      display: none;
    }
  }
`;
