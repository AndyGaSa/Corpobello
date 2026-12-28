import { PropTypes } from 'prop-types';
import Head from 'next/head';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { TextField, Button } from '@mui/material';
import Header from '../components/Header';
import styles from '../styles/Signup.module.css';

export default function Signup({ username }) {
  const router = useRouter();
  const [errorStatus, setErrorStatus] = useState('');
  const [password, setPassword] = useState('');
  const [legend, setPasswordLegend] = useState('');
  const [errorTitle, setPasswordErrorTitle] = useState(false);
  const [name, setName] = useState('');
  const [nameLegend, setNameLegend] = useState('');
  const [nameErrorTitle, setNameErrorTitle] = useState(false);
  const [mailTitle, setMailTitle] = useState('');
  const [mailLegend, setMailLegend] = useState('');
  const [mailErrorTitle, setMailErrorTitle] = useState(false);

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  async function handleSubmit(event) {
    event.preventDefault();
    const nameOk = name.trim().length > 0;
    setNameErrorTitle(!nameOk);
    setNameLegend(nameOk ? '' : 'El campo nombre no puede estar vacío');
    const mailOk = validateEmail(mailTitle.trim());
    setMailErrorTitle(!mailOk);
    setMailLegend(mailOk ? '' : 'Introduce un e-mail válido');
    const passOk = password.trim().length >= 6;
    setPasswordErrorTitle(!passOk);
    setPasswordLegend(passOk ? '' : 'La contraseña debe tener al menos 6 caracteres');
    if (!nameOk || !mailOk || !passOk) return;
    try {
      await axios.post('/api/signup', {
        name: name.trim(),
        email: mailTitle.trim().toLowerCase(),
        password,
      });
      await axios.post('/api/userHandler', { email: mailTitle.trim().toLowerCase(), password });
      setErrorStatus('');
      router.push('/');
    } catch {
      setErrorStatus(
        'Ya existe un usuario con este mail o no se pudo registrar. Inténtalo de nuevo.',
      );
    }
  }
  return (
    <>
      <Head>
        <title>Corpobello - Signup</title>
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
              Bienvenid@
              <br />
              Regístrate y únete!
            </h1>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <TextField
                autoComplete="name"
                className={styles.loginInput}
                onChange={(event) => {
                  setName(event.target.value);
                  setNameErrorTitle(false);
                  setNameLegend('');
                }}
                autoFocus
                error={nameErrorTitle}
                label="Nombre y Apellidos"
                helperText={nameLegend}
                variant="outlined"
              />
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
                error={mailErrorTitle}
                label="E-mail"
                helperText={mailLegend}
                variant="outlined"
              />
              <TextField
                autoComplete="new-password"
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
              <Button variant="contained" type="submit">
                Crear cuenta
              </Button>
              <p className={styles.errorMessage}>{errorStatus}</p>
            </form>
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

Signup.propTypes = {
  username: PropTypes.string.isRequired,
};
