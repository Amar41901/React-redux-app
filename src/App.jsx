import { Provider } from 'react-redux';
import {store} from './app/store';
import Counter from './features/counter/Counter';
import Products from './features/product/Products';


function App(props) {
  return (
    <Provider store ={store}>
      <h1>Redux - Centralized State Management</h1>
      <Products/>
    </Provider>
  );
}

export default App;