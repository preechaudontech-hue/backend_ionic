import { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import CounterBox from '../components/CounterBox';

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
        <CounterBox value={count} />
      </IonContent>
    </IonPage>
  );
};

export default Home;
