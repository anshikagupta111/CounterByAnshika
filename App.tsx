import React from 'react'
import store from './android/app/src/redux/store'
import { Provider } from 'react-redux'
import Counter from './android/app/src/components/Counter'
const App=()=> {
return(
  <Provider store={store}>
    <Counter/>
  </Provider>
  
)
  
}
export default App;
