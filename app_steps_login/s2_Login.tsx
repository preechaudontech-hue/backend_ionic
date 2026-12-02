import { useState } from 'react';
import { IonButton, IonContent, IonHeader, IonInput, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { login, User } from '../services/auth';
import './Login.css';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(username, password);
      setUser(data.user);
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
          {user && <p>ยินดีต้อนรับ {user.name}</p>}
          <IonButton type="submit" expand="block" disabled={loading}>
            {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default Login;
