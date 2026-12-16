import { useEffect } from 'react'
import PropTypes from 'prop-types'

function Notification({ message, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3000)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return <div className="notification">{message}</div>
}

Notification.propTypes = {
  message: PropTypes.string.isRequired,
  onDismiss: PropTypes.func.isRequired,
}

export default Notification