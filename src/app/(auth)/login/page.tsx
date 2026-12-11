"use client";

import { CustomerError } from "@/lib/shopify/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import { FormData } from "../sign-up/page";

const Login = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessages, setErrorMessages] = useState<CustomerError[]>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrorMessages([]);

      const response = await fetch("/api/customer/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseData = await response.json();

      if (response.ok) {
        setErrorMessages([]);
        const data = responseData;
        localStorage.setItem("user", JSON.stringify(data));
        router.push("/");
      } else {
        const errors = responseData.errors || [];
        setErrorMessages(errors.length ? errors : [{ code: "LOGIN_FAILED", field: [], message: "Inloggningen misslyckades. Kontrollera dina uppgifter och försök igen." }]);
      }
    } catch {
      setErrorMessages([{ code: "NETWORK_ERROR", field: [], message: "Kunde inte ansluta just nu. Försök igen om en stund." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-14 sm:py-20">
      <div className="container">
        <div className="mx-auto max-w-md rounded-3xl border border-[#e8e4de] bg-[#faf8f3] p-7 sm:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-medium tracking-tight text-[#171615] mb-2">Logga in</h1>
            <p className="text-base leading-relaxed text-[#524e49]">
              Ange din e-postadress och ditt lösenord för att logga in på ditt Pawlira-konto.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-base font-semibold text-[#242222] mb-2">E-postadress</label>
              <input
                id="login-email"
                className="pawlira-contact-input"
                placeholder="namn@exempel.se"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                name="email"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-base font-semibold text-[#242222] mb-2">Lösenord</label>
              <input
                id="login-password"
                className="pawlira-contact-input"
                placeholder="••••••••"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                name="password"
              />
            </div>

            {errorMessages.length > 0 && (
              <div role="alert" className="rounded-xl border border-[#dfaaa4] bg-white px-4 py-3 text-base text-[#8e251d]">
                {errorMessages.map((error: CustomerError, i: number) => (
                  <p key={(error.code || "err") + i} className="m-0">
                    {error.code === "UNIDENTIFIED_CUSTOMER"
                      ? "Felaktig e-postadress eller lösenord."
                      : error.message || "Felaktig e-postadress eller lösenord."}
                  </p>
                ))}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary rounded-full w-full py-3.5 cursor-pointer"
            >
              {loading ? (
                <BiLoaderAlt className="animate-spin mx-auto" size={22} />
              ) : (
                "Logga in"
              )}
            </button>
          </form>

          <div className="mt-6 flex justify-center gap-x-2 text-base">
            <p className="text-[#524e49]">Har du inget konto?</p>
            <Link className="underline font-semibold text-[#171615]" href="/sign-up">
              Skapa konto
            </Link>
          </div>

          <div className="mt-5 border-t border-[#e5e0d8] pt-5 text-center text-xs text-[#625b53]">
            Frågor om en beställning?{" "}
            <Link href="/contact" className="underline text-[#171615]">
              Kontakta kundservice
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
