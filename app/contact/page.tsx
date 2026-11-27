import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('Kontakt');

export default function ContactPage() {
  return (
    <main>
      <h1>Kontakt</h1>
      <p style={{ textAlign: 'center' }}>
        Bei Anfragen bitte eine E-Mail an <a href="mailto:henrike@legner.com">henrike@legner.com</a>{' '}
        schicken, oder das folgende Formular ausfüllen:
      </p>
      <form action="https://mathigon.org/form?id=henrike" method="post">
        <label>
          Name
          <input type="text" name="name" required autoComplete="name" />
        </label>
        <label>
          E-Mail Adresse
          <input type="email" name="email" required autoComplete="email" />
        </label>
        <label>
          Nachricht
          <textarea name="text" rows={6} required />
        </label>
        <button type="submit">Abschicken</button>
      </form>
    </main>
  );
}
