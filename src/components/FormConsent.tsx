import { Link } from 'react-router-dom';

/** Required, unticked consent checkbox for every form (GDPR). */
export const FormConsent = ({ id, tone = 'light' }: { id: string; tone?: 'light' | 'dark' }) => (
  <div className={`flex items-start gap-3 text-sm leading-relaxed ${tone === 'dark' ? 'text-paper/75' : 'text-ink-soft'}`}>
    <input
      type="checkbox"
      id={id}
      name="privacy_consent"
      value="yes"
      required
      className="mt-0.5 h-5 w-5 flex-none cursor-pointer accent-[#1f6b60]"
    />
    <label htmlFor={id} className="cursor-pointer">
      I agree that you use my details to answer my request, as described in the{' '}
      <Link
        to="/privacy"
        target="_blank"
        rel="noopener"
        className={`underline underline-offset-4 ${tone === 'dark' ? 'text-paper hover:text-glacier' : 'text-ink hover:text-river'}`}
      >
        privacy policy<span className="sr-only"> (opens in a new tab)</span>
      </Link>
      .
    </label>
  </div>
);
