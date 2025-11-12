const PredictionTable = ({ predictions }) => {
  if (predictions.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No predictions yet. Upload an image to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full"> 
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Image</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Patient</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Disease</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Confidence</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {predictions.map((pred) => (
            <tr key={pred.id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <img
                  src={pred.image}
                  alt="Prediction"
                  className="w-16 h-16 object-cover rounded-lg"
                />
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {pred.prediction || 'N/A'}
              </td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900">
                {pred.disease}
              </td>
              <td className="px-4 py-3">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                 {(Number(pred.confidence) * 100).toFixed(1)}%

                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {new Date(pred.date).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PredictionTable;