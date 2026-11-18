import { IonFab, IonFabButton, IonFabList, IonIcon } from '@ionic/react';
import { add, remove, refresh, apps } from 'ionicons/icons';
import './FabCounter.css';

interface FabCounterProps {
  onAdd: () => void;
  onSub: () => void;
  onClear: () => void;
}

const FabCounter: React.FC<FabCounterProps> = ({ onAdd, onSub, onClear }) => {
  return (
    <IonFab slot="fixed" vertical="bottom" horizontal="end">
      <IonFabButton>
        <IonIcon icon={apps} />
      </IonFabButton>
      <IonFabList side="top">
        <IonFabButton color="success" onClick={onAdd}>
          <IonIcon icon={add} />
        </IonFabButton>
        <IonFabButton color="warning" onClick={onSub}>
          <IonIcon icon={remove} />
        </IonFabButton>
        <IonFabButton color="danger" onClick={onClear}>
          <IonIcon icon={refresh} />
        </IonFabButton>
      </IonFabList>
    </IonFab>
  );
};

export default FabCounter;
