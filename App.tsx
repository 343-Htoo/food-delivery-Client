import 'react-native-gesture-handler';
import React from 'react'
import {AppNavigator} from './src/navigations/AppNavigator';
import { Provider } from 'react-redux';
import {store} from './src/slices/store';
export default function App() {
  return (
    <Provider store={store}>
            <AppNavigator/>    
    </Provider>

  )
}

