import { Link } from "react-router-dom";

const quickLinks = [
  // 1. objects with name and path, like your navbar links
  //    (Home, Courses, About, Contact)
];

function Footer() {
  return (
    <footer className="bg-blue-900 text-white p-8 mt-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          {/* 2. About: an h3 with your institute name, a p with one line */}
        </div>

        <div>
          {/* 3. Quick Links: an h3, then a ul where quickLinks.map(...)
                 returns <li key=...><Link to=...>...</Link></li> */}
        </div>

        <div>
          {/* 4. Contact: an h3, then p tags for address, email, phone
                 (fake details for now) */}
        </div>
      </div>

      <p className="mt-6 text-center text-sm">
        {/* 5. copyright line, like © 2026 Your Institute Name */}
      </p>
    </footer>
  );
}

export default Footer;