import { CONTACTS, NFC_STEPS } from "@/data/content";
import type { ServiceKey } from "@/data/pricing";

import { CalculatorIcon, Phone } from "./icons";
import { NfcDemo } from "./NfcDemo";
import { Reveal } from "./Reveal";

export function NfcSection({ onPick }: { onPick: (key: ServiceKey) => void }) {
  return (
    <section id="nfc" className="section nfc ink-board">
      <div className="shell nfc-layout">
        <Reveal>
          <h2 className="display-section impressed">Как работают NFC-метки</h2>
          <p className="nfc-intro">
            Клиент подносит смартфон к метке, нажимает на уведомление и попадает на вашу страницу.
            Устанавливать приложение не нужно.
          </p>
          <ol className="nfc-steps">
            {NFC_STEPS.map(({ num, title, text }) => (
              <li key={num}>
                <span aria-hidden="true">{num}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="nfc-links">
            <a href="#calc" onClick={() => onPick("nfc")} className="btn btn-primary">
              <CalculatorIcon /> Рассчитать метки
            </a>
            <a href={CONTACTS.phoneHref} className="press-link">
              <Phone /> Позвонить
            </a>
          </div>
        </Reveal>
        <NfcDemo />
      </div>
    </section>
  );
}
