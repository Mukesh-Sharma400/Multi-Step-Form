import styled from "styled-components";

/**
 * A large selectable row around a native radio or checkbox, which keeps
 * keyboard and screen reader behaviour.
 */
export default function Choice({ icon, title, detail, price, note, ...input }) {
  return (
    <Row>
      <input {...input} />
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVG */}
      {icon && <img src={icon} alt="" width="44" height="44" />}
      <Text>
        <strong>{title}</strong>
        {detail && <span>{detail}</span>}
      </Text>
      <Price>
        <strong>{price}</strong>
        {note && <span>{note}</span>}
      </Price>
    </Row>
  );
}

const Row = styled.label`
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 16px;
  border: 2px solid var(--faint-line);
  border-radius: 14px;
  background: var(--raised);
  cursor: pointer;
  transition: border-color 0.15s;
  &:hover {
    border-color: var(--line);
  }
  &:has(:checked) {
    border-color: var(--amber);
  }
  &:has(:focus-visible) {
    outline: 3px solid var(--amber);
    outline-offset: 3px;
  }
  input {
    flex: none;
    width: 22px;
    height: 22px;
    margin: 0;
    accent-color: var(--amber);
    outline: none;
    cursor: pointer;
  }
  @media (max-width: 480px) {
    padding: 12px;
    gap: 12px;
  }
`;

const Text = styled.span`
  flex: 1;
  min-width: 0;
  strong {
    display: block;
    font-size: 1.0625rem;
  }
  span {
    color: var(--muted);
    font-size: 0.9375rem;
  }
`;

const Price = styled.span`
  text-align: right;
  white-space: nowrap;
  span {
    display: block;
    color: var(--muted);
    font-size: 0.875rem;
  }
`;
