import React from 'react';
import { getPrices } from '../lib/demoData';
import { PropTypes } from 'prop-types';
import Head from 'next/head';
import dynamic from 'next/dynamic';

const Reserves = dynamic(() => import('../components/Reserves'), { ssr: false });
import Header from '../components/Header';
import styles from '../styles/Services.module.css';

export default function ReservesPage({ username, prices }) {
  return (
    <>
      <Head>
        <title>Corpobello -Reservas</title>
        <meta
          name="description"
          content="Tu centro de estetica y peluqueria de confianza en Badalona"
        />
        <link rel="icon" href="/static/images/favicon-96x96.png" />
        <meta charset="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content="Estetica Belleza Peluqueria Salon Masajes Masaje Spa Badalona"
        />

        <link rel="manifest" href="/manifest.webmanifest" />

        <meta name="theme-color" content="#417505" />
      </Head>
      <Header username={username} />
      <main>
        <div className={styles.portraitDiv}>
          <h3>CORPOBELLO</h3>
          <h2>TE ESTAMOS ESPERANDO</h2>
        </div>
        <Reserves prices={prices} />
      </main>
    </>
  );
}

export async function getServerSideProps({ req }) {
  return { props: { username: req.cookies.username || 'undefined', prices: await getPrices() } };
}

ReservesPage.propTypes = {
  username: PropTypes.string.isRequired,
  prices: PropTypes.objectOf(PropTypes.string).isRequired,
};
