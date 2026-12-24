
import { useState } from "react";
import Ticket from "./Ticket";
import "./Lottery.css";

function generateTicket() {
    return [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10)
    ];
}

export default function Lottery() {

    const [ticket, setTicket] = useState(generateTicket());

    const sum = ticket.reduce((total, digit) => total + digit, 0);

    const isWinning = sum === 15;

    const buyTicket = () => {
        setTicket(generateTicket());
    };

    return (
        <div className="lottery-container">

            <div className="lucky-banner">
                🍀 Today's Lucky Number: <span>15</span>
            </div>

            <h1>🎰 Lottery Game</h1>

            <p className="subtitle">
                Try your luck! Generate a ticket and win.
            </p>

            <Ticket ticket={ticket} />

            <h2 className="ticket-sum">
                Ticket Sum: {sum}
            </h2>

            
{isWinning ? (
    <div className="winner-section">
        <div className="confetti">🎉 🎊 🥳 🎊 🎉</div>

        <h2 className="win-message">
            🏆 Congratulations! You Won 1 Crror! 
        </h2>

        <p className="winner-subtitle">
              Amazing! Your are So lucky 
        </p>

        <div className="winner-stars">
            ⭐ ✨ ⭐ ✨ ⭐
        </div>
    </div>
) : (
    <h2 className="lose-message">
        😢 Better Luck Next Time 😢
    </h2>
)}


            <button onClick={buyTicket}>
                🎟️ Generate New Ticket
            </button>

            
            <div className="footer-text">
                <span>✨</span>
                <p>Every ticket brings a new chance!</p>
                <small>Keep trying, your lucky moment could be next. 🍀</small>
            </div>


        </div>
    );
}
