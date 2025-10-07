const Cancel = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-50">
      <h1 className="text-2xl font-bold text-red-700 mb-4">
        決済がキャンセルされました
      </h1>
      <p className="text-gray-700 mb-6">
        再度購入をご希望の場合は、カートからやり直してください。
      </p>
      <a
        href="/ec"
        className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700">
        トップに戻る
      </a>
    </div>
  );
};

export default Cancel;
