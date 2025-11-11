import PropTypes from 'prop-types';

function Panel({ title, children, isActive, onShow }) {
  return (
    <section className="panel">
      <h3>{title}</h3>
      {isActive ? (
        <p className="panel-body">{children}</p>
      ) : (
        <button className="btn" onClick={onShow}>
          Show
        </button>
      )}
    </section>
  );
}

Panel.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  isActive: PropTypes.bool.isRequired,
  onShow: PropTypes.func.isRequired
};

export default Panel;
