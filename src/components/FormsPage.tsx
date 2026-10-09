import { LoginForm } from './forms/LoginForm';
import { RegistrationForm } from './forms/RegistrationForm';
import { SearchFilterForm } from './forms/SearchFilterForm';
import { PaymentForm } from './forms/PaymentForm';
import { ContactForm } from './forms/ContactForm';
import { SubscriptionForm } from './forms/SubscriptionForm';
import { SurveyForm } from './forms/SurveyForm';
import { SettingsForm } from './forms/SettingsForm';
import { ProfileForm } from './forms/ProfileForm';
import { CheckoutForm } from './forms/CheckoutForm';

export function FormsPage() {
  return (
    <main className="page forms-page">
      <header className="page-head">
        <p className="eyebrow">Pattern library · 10 forms</p>
        <h1>Forms</h1>
        <p>Common form patterns used in business applications, from sign-in to checkout.</p>
      </header>

      <h2 className="section-head">Authentication</h2>
      <LoginForm />
      <RegistrationForm />

      <h2 className="section-head">Data entry</h2>
      <ContactForm />
      <ProfileForm />
      <SubscriptionForm />

      <h2 className="section-head">Transactions</h2>
      <PaymentForm />
      <CheckoutForm />

      <h2 className="section-head">Feedback &amp; preferences</h2>
      <SurveyForm />
      <SettingsForm />
      <SearchFilterForm />
    </main>
  );
}
