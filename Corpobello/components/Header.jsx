/* eslint-disable jsx-a11y/label-has-associated-control */
import { useRouter } from 'next/router';
import React, { useState, useEffect } from 'react';
import { PropTypes } from 'prop-types';
import Link from 'next/link';
import Image from 'next/image';
import bigLogoCb from '../public/static/images/bigLogoCb.svg';

export default function Header({ username }) {
  let { pathname } = useRouter();
  pathname = pathname.substring(1);
  const [allValues, setAllValues] = useState({});
  const [homeOrNot, setHomeOrNot] = useState('bigHeader');
  const [homeOrNotMobile, setHomeOrNotMobile] = useState('mobile-menu');
  useEffect(() => {
    if (pathname.length === 0) {
      setAllValues({ home: 'actualPage anchor' });
      setHomeOrNot('bigHeader');
      setHomeOrNotMobile('mobile-menu');
    } else if (
      pathname === 'login' ||
      pathname === 'signup' ||
      pathname === 'profile'
    ) {
      setAllValues({ login: 'actualPage anchor' });
      setHomeOrNot('bigHeader');
      setHomeOrNotMobile('mobile-menu');
    } else {
      setAllValues({ [pathname]: 'actualPage anchor' });
      setHomeOrNot('bigHeaderPink');
      setHomeOrNotMobile('mobile-menuPink');
    }
  }, [pathname]);
  let userButtonMobile;
  let userButton;
  if (username && username === 'undefined') {
    userButtonMobile = (
      <div className="mobile-menu__item"><Link href="/login" className={allValues.login ? allValues.login : 'notActual anchor'}>INICIAR SESIÓN</Link></div>
    );
    userButton = (
      <Link href="/login" className={`anchor ${allValues.login}`}>
          INICIAR SESIÓN
        </Link>
    );
  } else {
    userButtonMobile = (
      <div className="mobile-menu__item"><Link href="/profile" className={allValues.login ? allValues.login : 'notActual anchor'}>{username?.toUpperCase()}</Link></div>
    );
    userButton = (
      <Link href="/profile" className={`anchor ${allValues.login}`}>
          {username?.toUpperCase()}
        </Link>
    );
  }
  return (
    <header>
      <nav className={homeOrNot}>
        <Link href="/">
          <Image src={bigLogoCb} className="logo" alt="Logo" />
        </Link>
        <Link href="/" className={`anchor ${allValues.home}`}>
            INICIO
          </Link>
        <Link href="/services" className={`anchor ${allValues.services}`}>
            SERVICIOS
          </Link>
        <Link href="/reserves" className={`anchor ${allValues.reserves}`}>
            RESERVA
          </Link>
        <Link href="/events" className={`anchor ${allValues.events}`}>
            EVENTOS
          </Link>
        <Link href="/contact" className={`anchor ${allValues.contact}`}>
            CONTACTO
          </Link>
        {userButton}
      </nav>
      <nav className={homeOrNotMobile}>
        <Image
          src={bigLogoCb}
          className="logo"
          height={36}
          width={400}
          alt="Logo"
        />
        <input
          type="checkbox"
          id="checkbox"
          className="mobile-menu__checkbox"
        />
        <label htmlFor="checkbox" className="mobile-menu__btn">
          <div className="mobile-menu__icon" />
        </label>
        <div className="mobile-menu__container">
          <div className="mobile-menu__list">
            <div className="mobile-menu__item"><Link href="/" className={
                    allValues.home ? allValues.home : 'notActual anchor'
                  }>INICIO</Link></div>
            <div className="mobile-menu__item"><Link href="/services" className={
                    allValues.services ? allValues.services : 'notActual anchor'
                  }>SERVICIOS</Link></div>
            <div className="mobile-menu__item"><Link href="/reserves" className={
                    allValues.reserves ? allValues.reserves : 'notActual anchor'
                  }>RESERVA</Link></div>
            <div className="mobile-menu__item"><Link href="/events" className={
                    allValues.events ? allValues.events : 'notActual anchor'
                  }>EVENTOS</Link></div>
            <div className="mobile-menu__item"><Link href="/contact" className={
                    allValues.contact ? allValues.contact : 'notActual anchor'
                  }>CONTACTO</Link></div>
            {userButtonMobile}
          </div>
        </div>
      </nav>
    </header>
  );
}

Header.propTypes = {
  username: PropTypes.string.isRequired,
};
