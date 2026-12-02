import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IonButton, IonContent, IonHeader, IonInput, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { login, saveToken } from '../services/auth';
import './Login.css';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token } = await login(username, password);
      saveToken(token);
      navigate('/home', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>เข้าสู่ระบบ</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <form className="login-box" onSubmit={handleSubmit}>
          <IonInput
            label="รหัสนักเรียน"
            labelPlacement="floating"
            fill="outline"
            value={username}
            onIonInput={e => setUsername(String(e.detail.value ?? ''))}
          />
          <IonInput
            label="รหัสผ่าน"
            labelPlacement="floating"
            fill="outline"
            type="password"
            value={password}
            onIonInput={e => setPassword(String(e.detail.value ?? ''))}
          />
          {error && <p className="login-error">{error}</p>}
          <IonButton type="submit" expand="block" disabled={loading}>
            {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default Login;
