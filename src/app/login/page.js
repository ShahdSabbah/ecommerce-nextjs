import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "تسجيل الدخول | ZAIN Store",
  description: "سجل دخولك أو أنشئ حساباً جديداً في متجر زين الإلكتروني.",
};

export default function LoginPage() {
  return (
    <section className="py-8">
      <AuthForm />
    </section>
  );
}
