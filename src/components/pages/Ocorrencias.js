import { useLocation } from 'react-router-dom'

import Message from '../layout/Message'

function Ocorrencias() {
  const location = useLocation()
  let message = ''
  if (location.state) {
    message = location.state.message
  }

  return (
    <div>
      <h1>Mural de Ocorrências</h1>
      {message && <Message type="success" msg={message} />}
      {/* Aqui entrará o card das ocorrências */}
    </div>
  )
}

export default Ocorrencias