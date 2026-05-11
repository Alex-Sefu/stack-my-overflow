import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';

const path = window.location.pathname;

function Page() {
  if (path === '/signin') return <SignIn />;
  if (path === '/signup') return <SignUp />;
  return <Home />;
}

function App() {
  return (
    <>
      <Navbar />
      <Page />
    </>
  );
}

export default App;
