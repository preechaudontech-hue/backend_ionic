import './CounterBox.css';

interface CounterBoxProps {
  value: number;
}

const CounterBox: React.FC<CounterBoxProps> = ({ value }) => {
  return (
    <div className="center">
      <h1 className="count">{value}</h1>
    </div>
  );
};

export default CounterBox;
