import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

export default function ProjetPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center py-8 px-2">
      <SectionTitle
        title="Business Intelligence (BI) Project"
        subtitle="Green Data Centre — Morocco"
      />
      <section className="max-w-3xl w-full bg-gradient-to-br from-[#004755] to-[#005f70] rounded-2xl p-8 md:p-12 text-white shadow-lg mt-8">
        <span className="inline-block bg-[#00d596]/20 text-[#00d596] text-sm font-semibold px-3 py-1 rounded-full mb-4">
          Active BI Project
        </span>
    
        <div className="w-full h-[60vh] rounded-lg overflow-hidden mb-8 flex items-center justify-center bg-[#00d596]/10">
          <iframe
            title="BI_Green_Tech__"
            src="https://app.powerbi.com/reportEmbed?reportId=4321d95e-7ede-4ba4-b5d8-2fcb711a2875&autoAuth=true&ctid=dae54ad7-43df-47b7-ae86-4ac13ae567af"
            allowFullScreen
            className="w-full h-full border-0"
            style={{ minHeight: 400 }}
          />
        </div>
        <div className="mt-6 flex flex-col items-center">
          <Link href="https://github.com/GREEN-IT-ORACLE-DATA-ENGINEERING" target="_blank" rel="noopener" className="inline-block bg-[#00d596] text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-[#00b87d] transition-all duration-300">
            View Project on GitHub
          </Link>
        </div>
      </section>
    </main>
  );
}
