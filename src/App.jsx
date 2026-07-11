import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import profiles from "./profiles";
export default function App() {
  return (
  <>
  <Navbar />
  <Main />
  <main className="container">
    {profiles.map((profile) => (
      <ProfileCard
      key={profile.id}
      profile={profile}
      />
      ))}
  </main>
  <Footer />
  </>
  );
}