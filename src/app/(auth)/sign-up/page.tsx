"use client";

import { CustomerError } from "@/lib/shopify/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import { BiLoaderAlt } from "react-icons/bi";

export interface FormData {
  firstName?: string;
  email: string;
  password: string;
}

const SignUp = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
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

  const handleSignUp = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrorMessages([]);

      const response = await fetch("/api/customer/sign-up", {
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
        setErrorMessages(errors.length ? errors : [{ code: "SIGNUP_FAILED", field: [], message: "Kontot kunde inte skapas. Kontrollera dina uppgifter och försök igen." }]);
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
            <h1 className="text-3xl font-medium tracking-tight text-[#171615] mb-2">Skapa konto</h1>
            <p className="text-base leading-relaxed text-[#524e49]">
              Fyll i dina uppgifter för att skapa ett kundkonto hos Pawlira.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label htmlFor="signup-name" className="block text-base font-semibold text-[#242222] mb-2">Namn</label>
              <input
                id="signup-name"
                name="firstName"
                className="pawlira-contact-input"
                placeholder="Ditt namn"
                type="text"
                autoComplete="given-name"
                required
                value={formData.firstName || ""}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-base font-semibold text-[#242222] mb-2">E-postadress</label>
              <input
                id="signup-email"
                name="email"
                className="pawlira-contact-input"
                placeholder="namn@exempel.se"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-base font-semibold text-[#242222] mb-2">Lösenord</label>
              <input
                id="signup-password"
                name="password"
                className="pawlira-contact-input"
                placeholder="Minst 5 tecken"
                type="password"
                autoComplete="new-password"
                minLength={5}
                required
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {errorMessages.length > 0 && (
              <div role="alert" className="rounded-xl border border-[#dfaaa4] bg-white px-4 py-3 text-base text-[#8e251d]">
                {errorMessages.map((error: CustomerError, i: number) => (
                  <p key={(error.code || "err") + i} className="m-0">
                    {error.message || "Kontot kunde inte skapas."}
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
                "Skapa konto"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs leading-relaxed text-[#625b53]">
            Genom att skapa ett konto godkänner du våra{" "}
            <Link className="underline text-[#171615]" href="/terms-services">
              köpvillkor
            </Link>{" "}
            och vår{" "}
            <Link className="underline text-[#171615]" href="/privacy-policy">
              integritetspolicy
            </Link>.
          </p>

          <div className="mt-5 border-t border-[#e5e0d8] pt-5 flex justify-center gap-x-2 text-base">
            <p className="text-[#524e49]">Har du redan ett konto?</p>
            <Link className="underline font-semibold text-[#171615]" href="/login">
              Logga in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
