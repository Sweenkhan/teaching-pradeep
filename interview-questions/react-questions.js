//1. What is react?
//React is a JavaScript library developed by Facebook for building user interfaces, 
// especially single-page applications. It allows developers to create reusable UI components.

//2. main feature of react?
// compononet base- architecture
// virtual DOM
// JSX syntax


//3. What is the virual DOM?
// virtual dom is a lightweight copy of the real dom. react uses it to optimize update by comparing changes(diffing) 
// and applying only neccessary updates of the real dom.


//4 what is JSX?
// jsx stands for javascript XML. it allows writing HTML like syntax inside javascript,
// which gets transformed into react element.


//5. What are component in React?
// Components are the building blocks of a React application.
// They encapsulate logic and UI and can be reused across the app.



//6. Difference between functional and class component?
//FUNCTIONAL: simpler, stateless (until hooks), easier to read.
//ClASS:      used to manage state and lifecycle before hook were introduced.


//7. What are props?
//props are read-only ,  passed from parent to child component to configure or customize them.


//8. Whate is state? 
// state is a built-in object used to store data that changes over time and affects how the component renders.


//9. Purpose of keys in react?
// Keys help to react identify which items have changed, are added, or removed in lists.
// the improve performance during re-rendering.



//10. lifecycle methods in class component: 
//  componentDidMount                      (when first time your component adding in dom tree)
//  componentDidUpdate                     (when state is changing or new props, component re-rendering)
//  componentWillUnmount                    (when your componet is coming out from the DOM tree)



//11. UseEffect vs lifecycle methods:
// useEffect hook in fucntional component replaces lifecycle methods. it runs after render and can clean up with a return function.


//12. What are hooks?
// hooks let you use state and lifecycle feature in fucntional component.


// 13. useState hook:
// Allows you to add state to functional components.
// const [count, setCount] = useState(0);


// 14 useEffect hook:
// Runs side effects like data fetching, subscriptions, or manually changing the DOM.


// 15 useContext:
// Accesses context values without prop drilling.


// 16. - useMemo:
// Memoizes expensive calculations to avoid re-computation.


// 17.- useCallback:
// Memoizes functions to prevent unnecessary re-renders.


//18. useRef:
// store a mutalble value that hpersists across renders, ofter used for DOM access.


//19. cutom hooks:
// reusable logic extracted form component using build-in hooks.


//20. - What is React Router?
// A library for handling routing in React apps. It enables navigation between views.
// - Implement routing:
// Use <BrowserRouter>, <Routes>, and <Route> to define paths and components



//21. what is redux?
//A predictable state container for JavaScript apps, often used with React.
// - Action: describes what happened
// - Reducer: handles state changes
// - Store: holds the application state



//22- Managing global state:
// Use Context API, Redux, Zustand.


//23 - Handling API calls:
// Use fetch, axios, or libraries like  useEffect.


//24 controlled vs uncontrolled component.
// controlled (we are controlling inputs with react state) onchange and value
// uncontrolled (we can use useRef for handling data in inputs)



//25 fragments.   <> </>
//we usses it for grouping multiple child. because react component take only one child


//26  code splitting and lazy loading:
// it reduce the initial load of application. load component only when needed using. React.lazy and Suspense

const Homepage = React.lazy(() => import("./homePage"))

{/* <Suspense fallback={<div>Loading..</div >} ></Suspense> */}



//27. Advantages of React:
// - Reusable components
// - Fast rendering
// - Strong community
// - Rich ecosystem
