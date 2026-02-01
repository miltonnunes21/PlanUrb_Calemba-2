
import styles from './Login.module.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [userType, setUserType] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        // Here you would typically handle the login/registration logic
        // For now, we'll just redirect to the new project page
        navigate('/novaocorrencia');
    }

    return (
        <div className={styles.login_container}>
            <h1>{isLogin ? 'Login' : 'Cadastro'}</h1>
            <form onSubmit={handleSubmit} className={styles.form}>
                {!isLogin && (
                    <div className={styles.form_control}>
                        <label htmlFor="name">Nome:</label>
                        <input type="text" id="name" placeholder="Digite seu nome" />
                    </div>
                )}
                {!isLogin && (
                    <div className={styles.form_control}>
                        <label htmlFor="userType">Tipo de Usuário:</label>
                        <select
                            name="userType"
                            id="userType"
                            onChange={(e) => setUserType(e.target.value)}
                            value={userType}
                        >
                            <option value="">Selecione o tipo de usuário</option>
                            <option value="Morador / Cidadão">Morador / Cidadão</option>
                            <option value="E.S.P">E.S.P</option>
                            <option value="Admin Local">Admin Local</option>
                            <option value="Admin Sistema">Admin Sistema</option>
                        </select>
                    </div>
                )}
                                <div className={styles.form_control}>
                                    <label htmlFor="email">Email:</label>
                                    <input type="email" id="email" placeholder="Digite seu email" />
                                </div>
                                {!isLogin && (
                                    <div className={styles.form_control}>
                                        <label htmlFor="telemovel">Número de telemóvel:</label>
                                        <input type="tel" id="telemovel" placeholder="Digite seu número de telemóvel" required />
                                    </div>
                                )}
                                <div className={styles.form_control}>
                                    <label htmlFor="password">Senha:</label>
                                    <input type="password" id="password" placeholder="Digite sua senha" />
                                </div>
                <button type="submit" className={styles.submit_btn}>{isLogin ? 'Entrar' : 'Cadastrar'}</button>
            </form>
            <p>
                {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
                <button onClick={() => setIsLogin(!isLogin)} className={styles.toggle_btn}>
                    {isLogin ? 'Cadastre-se' : 'Faça login'}
                </button>
            </p>
        </div>
    );
}

export default Login;
