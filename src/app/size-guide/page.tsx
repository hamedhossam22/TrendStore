export default function SizeGuide() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold mb-6">Size Guide</h1>

      <table className="w-full max-w-md border border-white/20">
        <thead>
          <tr className="bg-white/10">
            <th className="p-3">Size</th>
            <th className="p-3">Chest (cm)</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-center">
            <td className="p-3">S</td>
            <td className="p-3">88-92</td>
          </tr>
          <tr className="text-center">
            <td className="p-3">M</td>
            <td className="p-3">92-96</td>
          </tr>
          <tr className="text-center">
            <td className="p-3">L</td>
            <td className="p-3">96-100</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}