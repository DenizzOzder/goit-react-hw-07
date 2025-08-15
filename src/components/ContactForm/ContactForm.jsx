import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addContact } from '../../redux/contactsOps';
import css from './ContactForm.module.css';

export default function ContactForm() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || !phone.trim()) return;
    dispatch(addContact({ name: trimmed, phone }));
    setName('');
    setPhone('');
  };

  return (
    <form className={css.form} onSubmit={onSubmit}>
      <input
        className={css.input}
        name="name"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className={css.input}
        name="phone"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button className={css.button} type="submit">Add contact</button>
    </form>
  );
}