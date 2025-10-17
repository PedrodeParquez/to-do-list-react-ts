import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import store from './redux/store.js';
import { Provider as ReduxProvider } from 'react-redux';
import { Provider as TaskManagerProvider } from './contexts/TaskManagerContext';

createRoot(document.getElementById('root')).render(
  <ReduxProvider store={store}>
    <TaskManagerProvider>
      <App />
    </TaskManagerProvider>
  </ReduxProvider>
);