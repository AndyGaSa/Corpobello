import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { PropTypes } from 'prop-types';
import Link from 'next/link';
import Image from 'next/image';
import bigLogoCb from '../public/static/images/bigLogoCb.svg';

const LINKS = [
  ['/', 'INICIO', 'home'],
  ['/services', 'SERVICIOS', 'services'],
  ['/reserves', 'RESERVA', 'reserves'],
  ['/events', 'EVENTOS', 'events'],
  ['/contact', 'CONTACTO', 'contact'],
];

export default function Header({ username }) {
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  // Variant is derived during render (same on server and client):
  // the old useEffect version painted the home variant first on every
  // page and swapped it after hydration.
  const pink = !['/', '/login', '/signup', '/profile'].includes(pathname);
  const loggedIn = username && username !== 'undefined';
  const userHref = loggedIn ? '/profile' : '/login';
  const userLabel = loggedIn ? username.toUpperCase() : 'INICIAR SESIÓN';
  const isActive = (href) => pathname === href;
  const linkClass = (href) => (isActive(href) ? 'actualPage anchor' : 'anchor');
  const mobileLinkClass = (href) => (isActive(href) ? 'actualPage anchor' : 'notActual anchor');

  return (
    <header>
      <nav className={pink ? 'bigHeaderPink' : 'bigHeader'} aria-label="Principal">
        <Link href="/" aria-label="Corpobello - Inicio">
          <Image src={bigLogoCb} className="logo" alt="Corpobello" priority />
        </Link>
        {LINKS.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={linkClass(href)}
            aria-current={isActive(href) ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
        <Link href={userHref} className={linkClass(userHref)}>
          {userLabel}
        </Link>
      </nav>
      <nav className={pink ? 'mobile-menuPink' : 'mobile-menu'} aria-label="Principal móvil">
        <Link href="/" aria-label="Corpobello - Inicio">
          <Image
            src={bigLogoCb}
            className="logo"
            height={36}
            width={400}
            alt="Corpobello"
            priority
          />
        </Link>
        <input
          type="checkbox"
          id="checkbox"
          key={pathname}
          className="mobile-menu__checkbox"
          checked={menuOpen}
          onChange={(e) => setMenuOpen(e.target.checked)}
          aria-label="Abrir menú"
        />
        <label
          htmlFor="checkbox"
          className="mobile-menu__btn"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          <div className="mobile-menu__icon" />
        </label>
        <div className="mobile-menu__container">
          <div className="mobile-menu__list">
            {LINKS.map(([href, label]) => (
              <div className="mobile-menu__item" key={href}>
                <Link
                  href={href}
                  className={mobileLinkClass(href)}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </div>
            ))}
            <div className="mobile-menu__item">
              <Link
                href={userHref}
                className={mobileLinkClass(userHref)}
                onClick={() => setMenuOpen(false)}
              >
                {userLabel}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

Header.propTypes = {
  username: PropTypes.string.isRequired,
};
