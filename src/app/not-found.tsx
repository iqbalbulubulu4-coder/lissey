import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page-header noise min-h-[72vh]">
      <div className="shell relative z-10 flex min-h-[52vh] flex-col items-start justify-center">
        <span className="eyebrow text-gold-3">404</span>
        <h1 className="display mt-5 text-5xl md:text-7xl">
          Səhifə tapılmadı
        </h1>
        <p className="mt-6 max-w-md text-mist">
          Axtardığınız səhifə silinmiş və ya ünvan dəyişmiş ola bilər.
        </p>
        <Link href="/" className="btn btn--gold mt-10">
          <ArrowLeft size={15} className="btn__icon" />
          Ana səhifəyə qayıt
        </Link>
      </div>
    </div>
  );
}
