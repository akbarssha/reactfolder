import logo from './logo.svg';
import './App.css';
import Jsexport from './components/Jsexport';
import Car from './components/4WHEEL';
import {BrowserRouter,Routes,Route} from "react-router-dom"
import React from 'react';
import Functioncomp from './components/Functioncomp';
import Counter from './components/CounterApp';
import ChangeBG from './components/ChangeBG';
import Hidepara from './components/Hidepara';
import TodoList from './components/TodoList';
import INSTA from './components/INSTA'
import Useeffectz from './components/Useeffectz';
import Digitalc from './components/Digitalc';
import Usememoz from './components/Usememoz';
import UsestateForm from './components/UsestateForm';
import UsereducerForm from './components/UsereducerForm';
import UserefFocus from './components/UserefFocus';
import UseContext from './components/Usecontext';


function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/"element={<Jsexport/>}/>
         <Route path="/v"element={<Functioncomp/>}/>
         <Route path="/vv"element={<Counter/>}/>
         <Route path="/vvv"element={<ChangeBG/>}/>
         <Route path="/w"element={<Hidepara/>}/>
         <Route path="/ww"element={<TodoList/>}/>
         <Route path="/ii"element={<INSTA/>}/>
         <Route path="/iu"element={<Useeffectz/>}/>
         <Route path="/ig"element={<Digitalc/>}/>
         <Route path="/im"element={<Usememoz/>}/>
         <Route path="/if"element={<UsestateForm/>}/>
         <Route path="/ir"element={<UsereducerForm/>}/>
         <Route path="/is"element={<UserefFocus/>}/>
         <Route path="/ee"element={<UseContext/>}/>


         
         
         

      </Routes>
    </BrowserRouter>
  );
}

export default App;
