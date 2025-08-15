import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsOps';
import css from './ContactItem.module.css';

export default function ContactItem({ id, name, phone }) {
  const dispatch = useDispatch();
  return (
    <li className={css.item}>
      <span className={css.name}>{name}</span>
      <span className={css.phone}>{phone}</span>
      <button className={css.btn} onClick={() => dispatch(deleteContact(id))}>
        Delete
      </button>
    </li>
  );
}

ContactItem.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
};