import { type Lang } from '../i18n';

export default function Contact({ lang }: { lang: Lang }) {
  const t = (de: string, en: string) => (lang === 'de' ? de : en);

  return (
    <main>
      <h1>{t('Kontakt', 'Contact')}</h1>
      {lang === 'de' ? (
        <p style={{ textAlign: 'center' }}>
          Bei Anfragen bitte eine E-Mail an{' '}
          <a href="mailto:henrike@legner.com">henrike@legner.com</a> schicken, oder das folgende
          Formular ausfüllen:
        </p>
      ) : (
        <p style={{ textAlign: 'center' }}>
          For enquiries, please send an email to{' '}
          <a href="mailto:henrike@legner.com">henrike@legner.com</a>, or fill in the form below:
        </p>
      )}
      <form action="https://mathigon.org/form?id=henrike" method="post">
        <label>
          Name
          <input type="text" name="name" required autoComplete="name" />
        </label>
        <label>
          {t('E-Mail Adresse', 'Email address')}
          <input type="email" name="email" required autoComplete="email" />
        </label>
        <label>
          {t('Nachricht', 'Message')}
          <textarea name="text" rows={6} required />
        </label>
        <button type="submit">{t('Abschicken', 'Send')}</button>
      </form>
    </main>
  );
}
