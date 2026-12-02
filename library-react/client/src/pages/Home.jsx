import BookForm from "../components/BookForm.jsx";
import BookList from "../components/BookList.jsx";

// Files in client/public/ are served from the site root, so reference them
// by URL rather than importing them.
const HERO_IMAGE = "/pexels-dongdilac-27817983-hero.webp";

export default function Home() {
  return (
    <main className="mx-auto max-w-[1280px] px-4 py-8">
      <img
        src={HERO_IMAGE}
        alt="A cosy reading corner..."
        className="h-64 w-full object-cover object-center md:h-80 mt-4 rounded-sm shadow-lg"
      />
      <BookForm />
      <BookList />
    </main>
  );
}
