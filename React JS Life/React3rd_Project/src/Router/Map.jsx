import {createBrowserRouter} from 'react-router-dom'
import Contact from './Contact';
import Items from './Items';
import Home from './Home';
import About from './About';
import Navbar from './Navbar';
import Layout from './Layout';


 export let Mymap =createBrowserRouter([
    {
        path:'/',
        element:<Layout/>,
        children:[{
        path:'/home',
        element:<Home/>
    },

     {
        path:'/about',
        // element:<h1>{<About/>}</h1>
       //or
        element:<About/>
    },

     {
        path:'/items',
        element:<Items/>
    },

     {
        path:'/contact',
        element:<Contact/>
    }]
    },
    
    
]);
