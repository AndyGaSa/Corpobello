import { PropTypes } from 'prop-types';
import axios from 'axios';
import { safeGet, demoEvents } from '../lib/demoData';
import React from 'react';
import Link from 'next/link';
import Head from 'next/head';
import stylesHome from '../styles/Home.module.css';
import styles from '../styles/Events.module.css';
import Header from '../components/Header';

export default function Events({ username, events }) {
  return (
    <>
      <Head>
        <title>Corpobello - Eventos</title>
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
          <h3>VEN Y CONOCENOS</h3>
          <h2>NUESTROS EVENTOS</h2>
        </div>
        <section className={styles.ourServices}>
          <ul className={stylesHome.servicesCards}>
            {events?.map((event) => (
              <li key={event.title} className={stylesHome.serviceCardOne}>
                <div>
                  <h3>{event.title.toUpperCase()}</h3>
                  <h4>
                    {new Date(`${event.date}T12:00:00`).toLocaleDateString('es-ES', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </h4>
                  <p>{event.description}</p>
                  <Link href="/reserves"> RESERVA TU PLAZA</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

export async function getServerSideProps({ req }) {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000';
  const events = { data: await safeGet(axios, `${baseUrl}/api/eventsHandler`, demoEvents) };
  return {
    props: {
      username: req.cookies.username || 'undefined',
      events: events.data,
    },
  };
}

Events.propTypes = {
  username: PropTypes.string.isRequired,
  events: PropTypes.objectOf(PropTypes.string).isRequired,
};
