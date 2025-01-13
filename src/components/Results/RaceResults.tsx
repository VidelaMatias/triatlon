interface Data {
    
}
const RaceTable = ({ data }) => {
    return (
      <div className="max-w-6xl mx-auto p-4">
        <h1 className="text-3xl font-bold text-center mb-6">Resultados de Carreras</h1>
        
        {Object.keys(data).reverse().map((year) => (
          <div key={year} className="mb-8">
            <h2 className="text-2xl font-semibold text-center mb-4">Resultados {year}</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm text-left">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold">
                    <th className="border border-gray-300 p-3">Carrera</th>
                    <th className="border border-gray-300 p-3">Ciudad</th>
                    <th className="border border-gray-300 p-3">País</th>
                    <th className="border border-gray-300 p-3">Puesto General</th>
                    <th className="border border-gray-300 p-3">Puesto Categoría</th>
                    <th className="border border-gray-300 p-3">Distancia</th>
                    <th className="border border-gray-300 p-3">Tiempo</th>
                  </tr>
                </thead>
                <tbody>
                  {data[year].map((row, index) => (
                    <tr key={index} className="hover:bg-gray-100 hover:text-slate-700 ">
                      <td className="border border-gray-300 p-3">{row.carrera}</td>
                      <td className="border border-gray-300 p-3">{row.ciudad || "-"}</td>
                      <td className="border border-gray-300 p-3">{row.pais}</td>
                      <td className="border border-gray-300 p-3">{row.puesto_general || "-"}</td>
                      <td className="border border-gray-300 p-3">{row.puesto_categoria || "-"}</td>
                      <td className="border border-gray-300 p-3">{row.distancia || "-"}</td>
                      <td className="border border-gray-300 p-3">{row.tiempo || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  export default RaceTable;
  