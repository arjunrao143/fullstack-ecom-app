import { AppRoutes } from './routes/AppRoutes';
import { Toaster } from 'react-hot-toast';
import { useTheme } from './hooks/useTheme';

function App() {
  useTheme(); // Apply global theme preferences

  return (
    <>
      <AppRoutes />
      <Toaster position="top-right" />
    </>
  );
}

export default App;
