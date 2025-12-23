import React, { useState } from 'react';

type Operator = '+' | '-' | '*' | '/';

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState<string>('0');
  const [firstValue, setFirstValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForSecondValue, setWaitingForSecondValue] = useState<boolean>(false);

  const inputDigit = (digit: string) => {
    if (waitingForSecondValue) {
      setDisplay(digit);
      setWaitingForSecondValue(false);
      return;
    }
    setDisplay((prev) => (prev === '0' ? digit : prev + digit));
  };

  const inputDot = () => {
    setDisplay((prev) => (prev.includes('.') ? prev : prev + '.'));
  };

  const clearAll = () => {
    setDisplay('0');
    setFirstValue(null);
    setOperator(null);
    setWaitingForSecondValue(false);
  };

  const performOperation = (a: number, b: number, op: Operator) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : NaN;
      default: return b;
    }
  };

  const handleOperator = (nextOp: Operator) => {
    const inputValue = parseFloat(display);
    if (firstValue == null && !Number.isNaN(inputValue)) {
      setFirstValue(inputValue);
    } else if (operator) {
      const result = performOperation(firstValue ?? 0, inputValue, operator);
      setDisplay(String(result));
      setFirstValue(result);
    }
    setWaitingForSecondValue(true);
    setOperator(nextOp);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);
    if (operator && firstValue != null && !Number.isNaN(inputValue)) {
      const result = performOperation(firstValue, inputValue, operator);
      setDisplay(String(result));
      setFirstValue(null);
      setOperator(null);
      setWaitingForSecondValue(false);
    }
  };

  const onButtonClick = (content: string) => {
    if ('0123456789'.includes(content)) {
      inputDigit(content);
    } else if (content === '.') {
      inputDot();
    } else if (content === 'C') {
      clearAll();
    } else if (content === '=') {
      handleEquals();
    } else if ('+-*/'.includes(content)) {
      const op = content as Operator;
      // map display symbols to operators if needed
      const opMap: Record<string, Operator> = {
        '+': '+', '-': '-', '×': '*', '÷': '/'
      } as const;
      const mapped = opMap[content] || op;
      // Normalize to one of '+','-','*','/'
      const normalized: Operator = mapped === '*' || mapped === '/' || mapped === '+' || mapped === '-' ? (mapped as Operator) : (op as Operator);
      handleOperator(normalized);
    }
  };

  const buttons = [
    'C', '(', ')'
  ]; // basic scaffold; we will rely on digits and ops in JSX below

  return (
    <div style={{ maxWidth: 320, margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>Calculator (Next.js + TS)</h2>
      <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, background: '#f7f7f7' }}>
        <div style={{ height: 60, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', fontSize: 32, padding: 8, background: '#fff', borderRadius: 6, marginBottom: 12 }}>{display}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=', '+'].map((btn) => {
            const isOp = '+-*/'.includes(btn);
            const key = btn;
            return (
              <button
                key={key}
                onClick={() => onButtonClick(btn)}
                style={{ height: 52, fontSize: 18, borderRadius: 6, background: isOp ? '#ffd166' : '#fff', border: '1px solid #ccc' }}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>
      <p style={{ textAlign: 'center', color: '#666', marginTop: 8 }}>Tip: Use the on-screen buttons to compute simple expressions.</p>
    </div>
  );
};

export default Calculator;
