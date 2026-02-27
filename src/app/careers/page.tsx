export default function CareersPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-6">Careers</h1>

      <p className="text-gray-400 mb-6">
        Join our growing team and help shape the future of fashion.
      </p>

      <div className="space-y-4">
        <div className="p-6 border border-white/10 rounded-xl bg-white/5">
          <h3 className="font-semibold text-lg">Marketing Specialist</h3>
          <p className="text-gray-400 text-sm">Cairo, Egypt</p>
        </div>

        <div className="p-6 border border-white/10 rounded-xl bg-white/5">
          <h3 className="font-semibold text-lg">Frontend Developer</h3>
          <p className="text-gray-400 text-sm">Remote</p>
        </div>
      </div>
    </div>
  );
}