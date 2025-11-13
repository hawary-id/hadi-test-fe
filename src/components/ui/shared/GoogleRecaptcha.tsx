import { RECAPTCHA_KEY } from "@/lib/env";
import { forwardRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

interface RecaptchaGoogleProps {
  onChange?: (token: string | null) => void;
}

const RecaptchaGoogle = forwardRef<ReCAPTCHA, RecaptchaGoogleProps>(
  ({ onChange }, ref) => {
    return <ReCAPTCHA ref={ref} sitekey={RECAPTCHA_KEY!} onChange={onChange} />;
  }
);

RecaptchaGoogle.displayName = "RecaptchaGoogle";
export default RecaptchaGoogle;
