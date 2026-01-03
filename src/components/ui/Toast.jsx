export default function Toast({ message, type = "success" }) {
  const styles = {
    success: "bg-green-600 text-white",
  };

  return (
    <div
      className={`fixed top-5 right-5 p-3 rounded-lg shadow-lg ${styles[type]} animate-slide-in`}
    >
      {message}
    </div>
  );
}
