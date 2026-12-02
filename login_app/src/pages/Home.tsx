import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { clearToken, getMe, User } from '../services/auth';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getMe()
      .then(setUser)
      .catch(() => {
        clearToken();
        navigate('/login', { replace: true });
      });
  }, [navigate]);

  const logout = () => {
    clearToken();
    navigate('/login', { replace: true });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>หน้าหลัก</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>สวัสดี {user ? user.name : '...'}</h2>
        <p>รหัสนักเรียน: {user?.studentId}</p>
        <IonButton color="medium" onClick={logout}>
          ออกจากระบบ
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default Home;
