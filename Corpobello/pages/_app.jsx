/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import moment from 'moment';
import 'moment/locale/es';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import { ConfigProvider } from 'antd';
import esES from 'antd/locale/es_ES';

import { Provider } from 'react-redux';
import configureStore from '../redux/stores';
import Footer from '../components/Footer';
import 'antd/dist/antd.css';
import '../styles/Global.css';

moment.locale('es');
dayjs.locale('es');

function MyApp({ Component, pageProps }) {
  return (
    <Provider store={configureStore()}>
      <ConfigProvider locale={esES}>
        <Component {...pageProps} />
        <Footer />
      </ConfigProvider>
    </Provider>
  );
}

export default MyApp;
