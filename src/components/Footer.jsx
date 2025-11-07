export default function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-3">
        <div>© {new Date().getFullYear()} Event Me</div>
        <div className="flex items-center gap-4">
          <a className="hover:text-gray-900" href="/events">Events</a>
          <a className="hover:text-gray-900" href="/dashboard">Dashboard</a>
          <a className="hover:text-gray-900" href="/admin">Admin</a>
        </div>
      </div>
    </footer>
  );
}


