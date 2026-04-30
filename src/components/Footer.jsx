export default function Footer() {
  return (
    <footer className="bg-base-200 text-center p-10 mt-10">
      <h2 className="text-2xl font-bold">📚 BookApp</h2>

      <p className="mt-2">Your digital library platform</p>

      <div className="flex justify-center gap-4 mt-4">
        <a href="#">Facebook</a>
        <a href="#">Twitter</a>
        <a href="#">LinkedIn</a>
      </div>

      <div className="mt-4">
        <p>Contact: support@bookapp.com</p>
      </div>

      <p className="mt-6 text-sm">
        © 2026 All rights reserved
      </p>
    </footer>
  );
}