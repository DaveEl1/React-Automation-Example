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
      <h1>Forms</h1>
      <p>Common form patterns used in business applications.</p>

      <h2>Authentication</h2>
      <LoginForm />
      <RegistrationForm />

      <h2>Data Entry</h2>
      <ContactForm />
      <ProfileForm />
      <SubscriptionForm />

      <h2>Transactions</h2>
      <PaymentForm />
      <CheckoutForm />

      <h2>Feedback & Preferences</h2>
      <SurveyForm />
      <SettingsForm />
      <SearchFilterForm />
    </main>
  );
}
