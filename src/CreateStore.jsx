// import React from 'react';
// import {createStore} from 'redux';
// import {useSelector, useDispatch} from 'react-redux';

// //initial state
// //actions - object which change the type according to user interactions
// //reducers - logical code
// //store - store state data and provide it to the entire application
// //component - use hooks to collect lastest updated state from store

// //1. initial state:
// // const initialState = {
// //     count:0
// // }

// //2. actions:
// const increment=()=>{
//     return {
//         TYPE:"INCREMENT"
//     }
// }

// const decrement=()=>{
//     return {
//         TYPE:"DECREMENT"
//     }
// }

// const reset=()=>{
//     return {
//         TYPE:"RESET"
//     }
// }

// //3. reducers: pure functions with logical block of codes

// const reducer = (state = 0, action) =>{
//     switch(action.TYPE){
//         case 'INCREMENET': 
//         return state+1;

//         case 'DECREMENET': 
//         return state-1;

//         case 'RESET': 
//         return 0;
//     }
// }

// // 4. store object:
// const store = createStore(reducer);
// console.log("Store object: ", store.getState());

// function CreateStore(props) {
//     const data = useSelector((state)=>state);
//     console.log("data  return by use selector: : ", data);
//     const dispatch = useDispatch();
//     return (
//         <div>
//             <h1>Counter created using redux state management</h1>
//             <h3>Count: {data}</h3>
//             <button type='button' onClick={()=>dispatch(increment)}>Increment +</button>
//             <button type='button' onClick={()=>dispatch(decrement)}>Decrement -</button>
//             <button type='button' onClick={()=>dispatch(reset)}>Reset</button>
//         </div>
//     );
// }

// export {CreateStore, store};