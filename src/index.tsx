import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// redux
import { store } from './redux/store';
import { Provider } from 'react-redux';
// api
// import { api } from './redux/api';
// import { ApiProvider } from '@reduxjs/toolkit/dist/query/react';

// STORE -> Global state
// ACTION -> change state
// REDUCER
// DISPATCH

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      {/* <ApiProvider api={api}> */}
        <App />
      {/* </ApiProvider> */}
    </Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
