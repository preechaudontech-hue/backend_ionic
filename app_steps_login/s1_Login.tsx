import { useState } from 'react';
import { IonButton, IonContent, IonHeader, IonInput, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Login.css';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('กดเข้าสู่ระบบ', username, password);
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
          <IonButton type="submit" expand="block">
            เข้าสู่ระบบ
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default Login;
