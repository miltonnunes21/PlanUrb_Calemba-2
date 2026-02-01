import { useState } from 'react';

import styles from './OcorrenciaForm.module.css';

function OcorrenciaForm({ handleSubmit, btnText, ocorrenciaData }) {
  const [ocorrencia, setOcorrencia] = useState(ocorrenciaData || {});
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    // Here you would handle file upload logic, e.g., using FormData
    handleSubmit({ ...ocorrencia, files });
  };

  function handleChange(e) {
    setOcorrencia({ ...ocorrencia, [e.target.name]: e.target.value });
  }

  function handleCategory(e) {
    setOcorrencia({
      ...ocorrencia,
      category: {
        id: e.target.value,
        name: e.target.options[e.target.selectedIndex].text,
      },
    });
  }

  function handleFileChange(e) {
    const selectedFiles = Array.from(e.target.files);
    const maxFileSize = 15 * 1024 * 1024; // 15MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/webm', 'video/ogg'];
    let error = '';

    for (const file of selectedFiles) {
      if (file.size > maxFileSize) {
        error = `O ficheiro ${file.name} excede o limite de 15MB.`;
        break;
      }
      if (!allowedTypes.includes(file.type)) {
        error = `O tipo de ficheiro ${file.type} não é suportado.`;
        break;
      }
    }

    if (error) {
      setFileError(error);
      setFiles([]);
    } else {
      setFileError('');
      setFiles(selectedFiles);
    }
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      {/* ... existing form controls ... */}
      <div className={styles.form_control}>
        <label htmlFor="name">Título da ocorrência:</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Insira o título da ocorrência"
          onChange={handleChange}
          value={ocorrencia.name ? ocorrencia.name : ''}
        />
      </div>
      <div className={styles.form_control}>
        <label htmlFor="description">Descrição:</label>
        <textarea
          name="description"
          id="description"
          placeholder="Descreva a ocorrência"
          onChange={handleChange}
          value={ocorrencia.description ? ocorrencia.description : ''}
        ></textarea>
      </div>
      <div className={styles.form_control}>
        <label htmlFor="category">Categoria:</label>
        <select
          name="category_id"
          id="category_id"
          onChange={handleCategory}
          value={ocorrencia.category ? ocorrencia.category.id : ''}
        >
          <option>Selecione a categoria</option>
          <option value="Enchentes">Enchentes</option>
          <option value="Assaltos Frequentes">Assaltos Frequentes</option>
          <option value="Riscos à saúde pública (Lixo)">Riscos à saúde pública (Lixo)</option>
          <option value="Trânsito Condicionado">Trânsito Condicionado</option>
          <option value="Garimpo de Água">Garimpo de Água</option>
          <option value="Problema de Iluminação">Problema de Iluminação</option>
        </select>
      </div>
      <div className={styles.form_control}>
        <label htmlFor="file">Imagens ou Vídeos:</label>
        <input
          type="file"
          id="file"
          name="file"
          multiple
          onChange={handleFileChange}
        />
        {fileError && <p className={styles.error_message}>{fileError}</p>}
      </div>
      <button className={styles.submit_btn}>{btnText}</button>
    </form>
  );
}

export default OcorrenciaForm;