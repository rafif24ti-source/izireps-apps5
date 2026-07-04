import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm";

export default function ForgotPassword() {
  return (
    <>
      <PageMeta
        title="Lupa Password | PlayStation Rental"
        description="Forgot Password page for PlayStation Rental Application"
      />

      <AuthLayout>
        <ForgotPasswordForm />
      </AuthLayout>
    </>
  );
}