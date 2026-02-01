import styles from './Home.module.css'

import LinkButton from '../layout/LinkButton'

function Home() {
  return (
    <section className={styles.home_container}>
      <h1>
        Bem-vindo ao <span>PlanUrb Calemba 2</span>
      </h1>
      <p>Monitore e relate ocorrências urbanas no seu bairro.</p>
      <LinkButton to="/login" text="Registrar Ocorrência" />
    </section>
  )
}

export default Home
