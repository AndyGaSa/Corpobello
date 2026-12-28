import { PropTypes } from 'prop-types';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Notiflix from 'notiflix';
import { useDispatch, useSelector } from 'react-redux';
import useMediaQuery from 'use-media-antd-query';
import { Form, Input, Button, Select, Calendar, TimePicker } from 'antd';
import moment from 'moment-business-days';
import dayjs from 'dayjs';
import loadReserves from '../redux/actions/loadReserves';
import styles from '../styles/Reserve.module.css';

const { Option } = Select;

export default function Reserves() {
  const dispatch = useDispatch();
  const colSize = useMediaQuery();
  const [name, setName] = useState('');
  const [tel, setTel] = useState(0);
  const [email, setEmail] = useState('');
  const [currentDay, setCurrentDay] = useState(moment(new Date()).format('YYYY-MM-DD'));
  const [service, setService] = useState('');
  const [personal, setPersonal] = useState('');
  const screenIsBig = ['xxl', 'xl', 'lg', 'md'].includes(colSize);
  const [selectedHour, setSelectedHour] = useState('08');
  const [selectedMinutes, setSelectedMinutes] = useState('00');
  const reservesRaw = useSelector((store) => store.reserves);
  const reserves = Array.isArray(reservesRaw) ? reservesRaw : [];
  async function sendReserve() {
    if (
      !name.trim() ||
      !tel ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !service ||
      !personal
    ) {
      Notiflix.Report.warning(
        'Faltan datos',
        'Completa nombre, teléfono, e-mail válido, servicio y personal antes de reservar.',
        'Entendido',
      );
      return;
    }
    try {
      const { data: session } = await axios.post('/api/stripe/checkout', {
        success_url: window.location.href,
        cancel_url: window.location.href,
      });
      await axios.post('/api/reserveHandler', {
        name,
        date: {
          day: currentDay,
          hour: selectedHour,
          minute: selectedMinutes,
        },
        tel,
        email,
        service,
        personal,
      });
      if (session.demo) {
        Notiflix.Report.success(
          '¡Reserva registrada!',
          'Modo demostración: tu reserva ha quedado guardada sin pago.',
          'Genial!',
        );
        return;
      }
      window.location.href = session.url;
    } catch (error) {
      Notiflix.Report.failure(
        'Error!',
        'No se pudo completar la reserva. Inténtalo de nuevo.',
        'Ok',
      );
    }
  }
  function onServiceChange(value) {
    setService(value);
  }
  function onPersonalChange(value) {
    setPersonal(value);
  }
  function range(start, end) {
    const result = [];
    for (let i = start; i < end; i += 1) {
      result.push(i);
    }
    return result;
  }

  function disabledHours() {
    return [...range(0, 8), ...range(14, 15), ...range(21, 24)];
  }
  function disabledMinutes(h) {
    const todayReserves = reserves?.find((reserve) => reserve?.day === currentDay);
    const todayHours = todayReserves?.hoursAndMinutes?.map((hours) => Object?.entries(hours));
    const todayBlockedHours = todayHours?.filter((hour) => +hour[0][0] === h);
    let todayBlockedMinutes = todayBlockedHours?.map((mins) => mins[0][1][0]);
    const todayBlockedMinutes2 = todayBlockedHours?.map((mins) => mins[0][1][1]);
    if (todayBlockedMinutes2?.length === 1) {
      todayBlockedMinutes = todayBlockedMinutes.concat(todayBlockedMinutes2);
    }
    if (h === 13) {
      todayBlockedMinutes?.push(30);
      return todayBlockedMinutes || [30];
    }
    return todayBlockedMinutes || [];
  }
  function onPanelChange(value) {
    setCurrentDay(value.format().substring(0, 10));
  }
  function disabledDate(current) {
    const day = current.format('YYYY-MM-DD');
    return (
      disabledDates?.includes(day) ||
      !moment(day, 'YYYY-MM-DD').isBusinessDay() ||
      current.isBefore(dayjs().startOf('day'))
    );
  }
  function getAndSetReserves() {
    dispatch(loadReserves());
  }
  const disabledDates = reserves
    .filter((reserve) => reserve.freeTime < 1)
    .map((reserve) => reserve.day);
  useEffect(() => {
    getAndSetReserves();
  }, []);
  return (
    <section className={styles.ReservesBg}>
      <div className={styles.Reserves}>
        <div className={styles.ReservesCalendar}>
          <Calendar
            fullscreen={screenIsBig}
            className={styles.Calendar}
            onSelect={(value) => onPanelChange(value)}
            disabledDate={(current) => disabledDate(current)}
          />
        </div>
        <div className={styles.ReservesFormDiv}>
          <h2 className={styles.h2}>RESERVA YA</h2>
          <Form className={styles.ReservesForm}>
            <Form.Item name="nombre" rules={[{ required: true }]}>
              <Input
                className={styles.ReserveInput}
                placeholder="Nombre y Apellidos"
                autoComplete="name"
                onChange={(event) => setName(event.target.value)}
              />
            </Form.Item>
            <Form.Item name="telefono" rules={[{ required: true }]}>
              <Input
                type="number"
                className={styles.ReserveInput}
                placeholder="Teléfono"
                inputMode="tel"
                autoComplete="tel"
                onChange={(event) => setTel(event.target.value)}
              />
            </Form.Item>
            <Form.Item name="email" rules={[{ required: true }]}>
              <Input
                className={styles.ReserveInput}
                placeholder="E-mail"
                type="email"
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
              />
            </Form.Item>
            <Form.Item name="servicio" rules={[{ required: true }]}>
              <Select
                aria-label="Service selector"
                placeholder="Servicio"
                onChange={(event) => onServiceChange(event)}
              >
                <Option value="massage">Masaje</Option>
                <Option value="haircut">Peluqueria</Option>
                <Option value="spa">Spa</Option>
              </Select>
            </Form.Item>
            <Form.Item name="personal" rules={[{ required: true }]}>
              <Select
                aria-label="Personal selector"
                placeholder="Personal"
                onChange={(event) => onPersonalChange(event)}
              >
                <Option value="alicia">Alicia</Option>
                <Option value="marisol">Marisol</Option>
              </Select>
            </Form.Item>
            <TimePicker
              format="HH:mm"
              defaultValue={dayjs().hour(8).minute(0).second(0)}
              showNow={false}
              onSelect={(value) => {
                const timeString = value.format('HH:mm');
                setSelectedHour(timeString.substring(0, 2));
                setSelectedMinutes(timeString.substring(3, 5));
              }}
              minuteStep={30}
              disabledHours={() => disabledHours()}
              disabledMinutes={(h) => disabledMinutes(h)}
              hideDisabledOptions
            />
            <Form.Item>
              <Button className={styles.ReserveButton} type="primary" onClick={() => sendReserve()}>
                RESERVAR
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </section>
  );
}

Reserves.propTypes = {
  prices: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
};
