import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { ChevronLeftIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Button from "../ui/button/Button";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email) {
      setError("Email wajib diisi.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/forgot-password",
        {
          email: email,
        }
      );

      setSuccess(
        response.data.message ||
          "Link reset password berhasil dikirim. Silakan cek email Anda."
      );

      setEmail("");
    } catch (err) {
      console.error(err);

      if (err.response) {
        setError(
          err.response.data.message ||
            "Terjadi kesalahan saat mengirim email."
        );
      } else {
        setError(
          "Tidak dapat terhubung ke server. Pastikan backend Laravel sedang berjalan."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 w-full overflow-y-auto lg:w-1/2">
      <div className="w-full max-w-md mx-auto mb-5 sm:pt-10">
        <Link
          to="/login"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          <ChevronLeftIcon className="size-5" />
          Kembali ke Login
        </Link>
      </div>

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div className="mb-8">
          <h1 className="mb-2 text-2xl font-semibold text-gray-800">
            Lupa Password
          </h1>

          <p className="text-gray-500">
            Masukkan alamat email yang terdaftar. Kami akan mengirimkan link
            untuk membuat password baru.
          </p>
        </div>

        <form onSubmit={handleForgotPassword} className="space-y-5">
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="p-3 text-sm text-green-600 bg-green-50 rounded-lg">
              {success}
            </div>
          )}

          <div>
            <Label>Email</Label>

            <Input
              type="email"
              placeholder="Masukkan email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Mengirim..." : "Kirim Link Reset Password"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="font-semibold text-brand-500 hover:text-brand-600"
          >
            Kembali ke Login
          </Link>
        </div>
      </div>
    </div>
  );
}