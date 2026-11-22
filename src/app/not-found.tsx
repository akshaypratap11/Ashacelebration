import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF7F2] text-[#1D1A18] flex items-center justify-center p-4">
        <div className="text-center max-w-md bg-white p-8 rounded-sm border border-[#DEC272] shadow-xl">
          <div className="w-12 h-12 rounded-full border border-[#C59B27] flex items-center justify-center mx-auto mb-4 text-[#751520] font-bold text-xl font-serif">
            404
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#1D1A18] mb-2">
            Celebration Page Not Found
          </h1>
          <p className="text-xs text-[#4A4541] mb-6 leading-relaxed">
            The auspicious page you were looking for does not exist or has been shifted.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-2.5 bg-[#751520] hover:bg-[#5E1119] text-[#FAF7EE] text-xs font-bold rounded-sm tracking-wide transition-colors"
          >
            Return to Asha Celebration Homepage
          </Link>
        </div>
      </body>
    </html>
  );
}
