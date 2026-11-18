import { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import CounterBox from '../components/CounterBox';
import FabCounter from '../components/FabCounter';

const Home: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>ตัวนับ</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <CounterBox value={count} />
        <FabCounter
          onAdd={() => setCount(count + 1)}
          onSub={() => setCount(count - 1)}
          onClear={() => setCount(0)}
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;
