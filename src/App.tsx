import "../src/styles/main.css"
import FormTask from './componets/FormTask';
import TasksList from './componets/TasksList';
import { useEffect } from 'react'
import { readLocalStorage } from './data/localStorage';
import DeleteModal from './componets/DeleteModal';
import { useAppContext } from './contexts/TaskManagerContext';
import EditModal from './componets/EditModal';
import ShareModal from './componets/ShareModal';
import Backdrop from './componets/Backdrop';

function App() {
  const { setIndex, setListTasks } = useAppContext();

  useEffect(() => {
    const localStorageElements = readLocalStorage();

    if (localStorageElements) {
      setIndex(localStorageElements.length);

      setListTasks(localStorageElements);
    }
  }, []);

  return (
    <>
      <div className='fake-body'>
        <DeleteModal />
        <EditModal />
        <ShareModal />
        <Backdrop />

        <FormTask />

        <TasksList />
      </div>
    </>
  )
}

export default App