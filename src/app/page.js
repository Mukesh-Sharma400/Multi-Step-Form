"use client";

import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import {
  ADD_ONS,
  PLANS,
  completedSteps,
  formatPrice,
  priceOf,
  validateInfo,
} from "@/lib/order.mjs";
import { useHashStep } from "@/lib/useHashStep";
import Choice from "./components/Choice";
import Steps from "./components/Steps";
import Ticket from "./components/Ticket";

const STEPS = [
  {
    id: "info",
    name: "Your info",
    title: "Let’s get you signed up",
    intro: "This is a demo, so nothing you type leaves your browser.",
  },
  {
    id: "plan",
    name: "Plan",
    title: "Pick your plan",
    intro: "Pay yearly and get two months free.",
  },
  {
    id: "extras",
    name: "Add-ons",
    title: "Add some extras",
    intro: "All optional. Skip ahead if you don’t need any.",
  },
  {
    id: "review",
    name: "Review",
    title: "Does this look right?",
    intro: "Check your details before you confirm.",
  },
];

const FIELDS = [
  {
    name: "name",
    label: "Name",
    autoComplete: "name",
    placeholder: "e.g. Stephen King",
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    autoComplete: "email",
    placeholder: "e.g. stephenking@example.com",
  },
  {
    name: "phone",
    label: "Phone number",
    type: "tel",
    autoComplete: "tel",
    placeholder: "e.g. +1 234 567 890",
  },
];

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  plan: null,
  billing: "monthly",
  addOns: [],
};

export default function Home() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const unlocked = completedSteps(form);
  const [step, goTo] = useHashStep(
    STEPS.map(({ id }) => id),
    unlocked
  );
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const view = confirmed ? "confirmed" : step;
  const lastView = useRef(view);

  // Tells keyboard and screen reader users that the step changed.
  useEffect(() => {
    if (lastView.current === view) return;
    lastView.current = view;
    headingRef.current.focus();
    window.scrollTo(0, 0);
  }, [view]);

  const update = (changes) => {
    setForm((current) => ({ ...current, ...changes }));
    setErrors((current) => {
      const next = { ...current };
      for (const field of Object.keys(changes)) delete next[field];
      return next;
    });
  };

  const toggleAddOn = (id) =>
    update({
      addOns: form.addOns.includes(id)
        ? form.addOns.filter((item) => item !== id)
        : [...form.addOns, id],
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found =
      step === 0
        ? validateInfo(form)
        : step === 1 && !form.plan
          ? { plan: "Pick a plan to continue" }
          : {};
    setErrors(found);

    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      formRef.current.querySelector(`[name="${firstInvalid}"]`).focus();
    } else if (step === STEPS.length - 1) {
      setConfirmed(true);
    } else {
      goTo(step + 1);
    }
  };

  const restart = () => {
    setForm(EMPTY_FORM);
    setConfirmed(false);
    goTo(0);
  };

  const { title, intro } = STEPS[step];

  return (
    <Page>
      <main>
        {confirmed ? (
          <section>
            <Title ref={headingRef} tabIndex={-1}>
              You’re in, {form.name.trim().split(/\s+/)[0]}!
            </Title>
            <Intro>
              That’s the end of the demo. No account was created and nothing was
              charged.
            </Intro>
            <Primary type="button" onClick={restart}>
              Start again
            </Primary>
          </section>
        ) : (
          <>
            <Steps
              names={STEPS.map(({ name }) => name)}
              current={step}
              unlocked={unlocked}
              onSelect={goTo}
            />
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <Title ref={headingRef} tabIndex={-1}>
                {title}
              </Title>
              <Intro>{intro}</Intro>

              {step === 0 && (
                <Stack $gap="20px">
                  {FIELDS.map(({ name, label, ...input }) => (
                    <div key={name}>
                      <Label htmlFor={name}>{label}</Label>
                      <Input
                        type="text"
                        {...input}
                        id={name}
                        name={name}
                        value={form[name]}
                        onChange={(e) => update({ [name]: e.target.value })}
                        aria-invalid={Boolean(errors[name])}
                        aria-describedby={errors[name] && `${name}-error`}
                      />
                      {errors[name] && (
                        <ErrorText id={`${name}-error`}>
                          {errors[name]}
                        </ErrorText>
                      )}
                    </div>
                  ))}
                </Stack>
              )}

              {step === 1 && (
                <>
                  <Billing role="radiogroup" aria-label="Billing">
                    {["monthly", "yearly"].map((billing) => (
                      <label key={billing}>
                        <input
                          type="radio"
                          name="billing"
                          value={billing}
                          checked={form.billing === billing}
                          onChange={() => update({ billing })}
                        />
                        {billing === "monthly" ? "Monthly" : "Yearly"}
                      </label>
                    ))}
                  </Billing>
                  <Stack role="radiogroup" aria-label="Plan">
                    {PLANS.map((plan) => (
                      <Choice
                        key={plan.id}
                        type="radio"
                        name="plan"
                        value={plan.id}
                        checked={form.plan === plan.id}
                        onChange={() => update({ plan: plan.id })}
                        icon={`/${plan.id}.svg`}
                        title={plan.name}
                        price={formatPrice(
                          priceOf(plan, form.billing),
                          form.billing
                        )}
                        note={form.billing === "yearly" && "2 months free"}
                      />
                    ))}
                  </Stack>
                  {errors.plan && (
                    <ErrorText role="alert">{errors.plan}</ErrorText>
                  )}
                </>
              )}

              {step === 2 && (
                <Stack role="group" aria-label="Add-ons">
                  {ADD_ONS.map((addOn) => (
                    <Choice
                      key={addOn.id}
                      type="checkbox"
                      name="addOns"
                      value={addOn.id}
                      checked={form.addOns.includes(addOn.id)}
                      onChange={() => toggleAddOn(addOn.id)}
                      title={addOn.name}
                      detail={addOn.detail}
                      price={`+${formatPrice(
                        priceOf(addOn, form.billing),
                        form.billing
                      )}`}
                    />
                  ))}
                </Stack>
              )}

              {step === 3 && (
                <Review>
                  {[
                    ["Name", form.name, 0],
                    ["Email", form.email, 0],
                    ["Phone", form.phone, 0],
                    [
                      "Plan",
                      `${PLANS.find(({ id }) => id === form.plan).name}, paid ${form.billing}`,
                      1,
                    ],
                    [
                      "Add-ons",
                      ADD_ONS.filter(({ id }) => form.addOns.includes(id))
                        .map(({ name }) => name)
                        .join(", ") || "None",
                      2,
                    ],
                  ].map(([label, value, target]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                      <dd>
                        <TextButton
                          type="button"
                          aria-label={`Change ${label.toLowerCase()}`}
                          onClick={() => goTo(target)}
                        >
                          Change
                        </TextButton>
                      </dd>
                    </div>
                  ))}
                </Review>
              )}

              <Actions>
                <Primary type="submit">
                  {step === STEPS.length - 1 ? "Confirm" : "Continue"}
                </Primary>
                {step > 0 && (
                  <TextButton type="button" onClick={() => goTo(step - 1)}>
                    Go back
                  </TextButton>
                )}
              </Actions>
            </form>
          </>
        )}
      </main>
      <Ticket form={form} confirmed={confirmed} />
      <Footer>
        Made by <a href="https://mukesh-sharma.vercel.app/">Mukesh Sharma</a>
      </Footer>
    </Page>
  );
}

const Page = styled.div`
  max-width: 1080px;
  min-height: 100dvh;
  margin: 0 auto;
  padding: 48px 24px 24px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  grid-template-rows: 1fr auto;
  align-items: start;
  gap: 48px 72px;
  @media (max-width: 860px) {
    max-width: 600px;
    padding: 24px 16px;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
    gap: 40px;
  }
`;

const Title = styled.h1`
  margin: 44px 0 8px;
  font-size: clamp(2rem, 6vw, 3rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.025em;
  text-wrap: balance;
  overflow-wrap: anywhere;
  &:focus {
    outline: none;
  }
  @media (max-width: 860px) {
    margin-top: 28px;
  }
`;

const Intro = styled.p`
  margin: 0 0 28px;
  color: var(--muted);
  font-size: 1.0625rem;
  line-height: 1.5;
`;

const Stack = styled.div`
  display: grid;
  gap: ${({ $gap = "12px" }) => $gap};
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  height: 54px;
  padding: 0 16px;
  border: 2px solid var(--line);
  border-radius: 12px;
  background: var(--raised);
  color: var(--text);
  font: inherit;
  font-size: 1.0625rem;
  &::placeholder {
    color: #94a8d0;
    opacity: 1;
  }
  &[aria-invalid="true"] {
    border-color: var(--error);
  }
`;

const ErrorText = styled.p`
  margin: 8px 0 0;
  color: var(--error);
`;

const Billing = styled.div`
  margin-bottom: 16px;
  display: inline-flex;
  border: 2px solid var(--line);
  border-radius: 12px;
  label {
    position: relative;
    min-height: 44px;
    padding: 0 20px;
    display: flex;
    align-items: center;
    border-radius: 9px;
    cursor: pointer;
  }
  input {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }
  label:has(:checked) {
    background: var(--text);
    color: var(--ink);
    font-weight: 700;
  }
  label:has(:focus-visible) {
    outline: 3px solid var(--amber);
    outline-offset: 4px;
  }
`;

const Review = styled.dl`
  margin: 0;
  > div {
    padding: 12px 0;
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    border-top: 1px solid var(--faint-line);
  }
  dt {
    color: var(--muted);
  }
  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }
  @media (max-width: 480px) {
    > div {
      grid-template-columns: 70px minmax(0, 1fr) auto;
    }
  }
`;

const Actions = styled.div`
  margin-top: 32px;
  display: flex;
  align-items: center;
  gap: 24px;
`;

const Primary = styled.button`
  min-height: 54px;
  padding: 0 32px;
  border: 0;
  border-radius: 12px;
  background: var(--amber);
  color: var(--ink);
  font: inherit;
  font-size: 1.0625rem;
  font-weight: 700;
  cursor: pointer;
  &:hover {
    background: var(--amber-hover);
  }
`;

const TextButton = styled.button`
  min-height: 44px;
  padding: 0 4px;
  border: 0;
  background: none;
  color: var(--text);
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
  &:hover {
    color: var(--amber);
  }
`;

const Footer = styled.footer`
  grid-column: 1 / -1;
  color: var(--muted);
  font-size: 0.9375rem;
  a {
    color: var(--text);
  }
`;
