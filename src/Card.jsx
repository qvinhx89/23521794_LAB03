import PropTypes from 'prop-types';

function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <hr className="divider" />
      <div className="card-body">{children}</div>
    </div>
  );
}

Card.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired
};

export default Card;
