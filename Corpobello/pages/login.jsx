import { PropTypes } from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Notiflix from 'notiflix';
import axios from 'axios';
import { TextField, Button } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import styles from '../styles/Login.module.css';

export default function Login({ username }) {
  const router = useRouter();
  const [errorStatus, setErrorStatus] = useState('');
  const [password, setPassword] = useState('');
  const [legend, setPasswordLegend] = useState('');
  const [errorTitle, setPasswordErrorTitle] = useState(false);
  const [mailTitle, setMailTitle] = useState('');
  const [mailLegend, setMailLegend] = useState('');
  const [mailErrorTitle, setMailErrorTitle] = useState(false);
  useEffect(() => {
    if (router.query.redirect) {
      Notiflix.Report.info(
        'Hola!',
        'Parece que has intentado acceder a la pagina perfil sin estar logeado.\n\rLogeate primero para poder acceder a tu perfil!',
        'Entendido',
      );
    }
  }, [router.query.redirect]);
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  async function handleSubmit(event) {
    event.preventDefault();
    const mailOk = validateEmail(mailTitle.trim());
    setMailErrorTitle(!mailOk);
    setMailLegend(mailOk ? '' : 'Introduce un e-mail válido');
    const passOk = password.trim().length > 0;
    setPasswordErrorTitle(!passOk);
    setPasswordLegend(passOk ? '' : 'La contraseña no puede estar vacía');
    if (!mailOk || !passOk) return;
    try {
      await axios.post('/api/userHandler', { email: mailTitle.trim().toLowerCase(), password });
      setErrorStatus('');
      router.push('/');
    } catch (error) {
      setErrorStatus(
        error?.response?.data?.message || 'No se pudo iniciar sesión. Inténtalo de nuevo.',
      );
    }
  }
  return (
    <>
      <Head>
        <title>Corpobello - Login</title>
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
      <main className={styles.mainContainer}>
        <div className={styles.bgDiv}>
          <section className={styles.loginContainer}>
            <h1>
              Hola,
              <br />
              Bienvenido de nuevo!
            </h1>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <TextField
                autoComplete="email"
                type="email"
                inputMode="email"
                className={styles.loginInput}
                onChange={(event) => {
                  setMailTitle(event.target.value);
                  setMailErrorTitle(false);
                  setMailLegend('');
                }}
                autoFocus
                error={mailErrorTitle}
                label="E-mail"
                helperText={mailLegend}
                variant="outlined"
              />
              <TextField
                autoComplete="current-password"
                className={styles.loginInput}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setPasswordErrorTitle(false);
                  setPasswordLegend('');
                }}
                error={errorTitle}
                label="Contraseña"
                type="password"
                helperText={legend}
                variant="outlined"
              />
              <Button variant="contained" type="submit" color="secondary">
                Iniciar sesión
              </Button>
              <p className={styles.errorMessage}>{errorStatus}</p>
            </form>
            <span>
              ¿No tienes una cuenta?
              <Link href="/signup"> Regístrate</Link>
            </span>
          </section>
        </div>
      </main>
    </>
  );
}

export async function getServerSideProps({ req }) {
  return {
    props: { username: req.cookies.username || 'undefined' },
  };
}

Login.propTypes = {
  username: PropTypes.string.isRequired,
};
