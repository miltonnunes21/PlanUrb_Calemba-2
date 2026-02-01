import { useNavigate } from 'react-router-dom'

import OcorrenciaForm from '../ocorrencia/OcorrenciaForm'
import styles from './NovaOcorrencia.module.css'

function NovaOcorrencia() {
  const navigate = useNavigate()

  function createOcorrencia(ocorrencia) {
    fetch('http://localhost:5000/ocorrencias', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ocorrencia),
    })
      .then((resp) => resp.json())
      .then((data) => {
        navigate('/ocorrencias', { state: { message: 'Ocorrência registrada com sucesso!' } })
      })
  }

  return (
    <div className={styles.novaocorrencia_container}>
      <h1>Registrar Nova Ocorrência</h1>
      <p>Descreva a ocorrência para que possamos analisá-la.</p>
      <OcorrenciaForm handleSubmit={createOcorrencia} btnText="Registrar" />
    </div>
  )
}

export default NovaOcorrencia