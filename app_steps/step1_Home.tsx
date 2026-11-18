import { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

const Home: React.FC = () => {
  const [count] = useState(0);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>ตัวนับ</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <h1 style={{ fontSize: 72 }}>{count}</h1>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
