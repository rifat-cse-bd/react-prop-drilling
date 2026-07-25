import { useState, Suspense } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import Main from './components/Main/Main'
import { ToastContainer, toast } from 'react-toastify';
import Loader from './components/Loader/Loader'


const loadData = async() =>{

    const promise = await fetch("/tickets.json")
    const res = promise.json()
    return res
  }
const jsonPromise = loadData();



function App() {

  const [inProgress, setInProgress] = useState([]);
  const [resolvedTasks, setresolvedTasks] = useState([]);


  
  // console.log(inProgress)

  return (
    <> 
    <Navbar></Navbar>
    <Banner inProgress={inProgress} resolvedTasks={resolvedTasks}></Banner>
    <Suspense fallback={<Loader></Loader>}>
        <Main inProgress={inProgress} setInProgress={setInProgress} resolvedTasks={resolvedTasks} setresolvedTasks={setresolvedTasks}  jsonPromise={jsonPromise}></Main>
    </Suspense>


    <ToastContainer />


    </>
  )
}

export default App
