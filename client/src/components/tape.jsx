import React from 'react';
import './style/tape.css';

const words = [
  'React.js',
  'Node.js',
  'Tailwind CSS',
  'Material UI',
  'Component Architecture',
  'Web Apps',
  'Responsive Design',
];

const Tape = () => {
  return (
    <div className="tape">
        <div className="tape-track">
            {words.map((word, i) => (
                <div className="tape-item" key={i}>
                    {word}
                    <span className="dot">●</span>
                </div>
            ))}
        </div>
    </div>
    );
};

export default Tape;
